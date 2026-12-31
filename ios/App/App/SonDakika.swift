import BackgroundTasks
import Capacitor
import UserNotifications

/// Son dakika bildirimi. Kullanıcı açarsa iOS uygun gördüğü aralıklarla denetimi çalıştırır; sitedeki küçük dosya okunur,
/// daha önce görülmemiş bir son dakika haberi varsa bildirim gösterilir. Sunucuya kullanıcıyla ilgili hiçbir bilgi gitmez.
enum SonDakika {
    static let gorev = "com.mevzuathabercin.app.sondakika"
    static let bildirim = "son-dakika"
    private static let adres = URL(string: "https://mevzuathabercin.com/haber/son-dakika.json")!
    private static let depo = UserDefaults.standard

    private struct Dosya: Decodable {
        struct Haber: Decodable { let id: String; let baslik: String; let zaman: String }
        let haber: Haber?
    }

    static var acik: Bool {
        get { depo.bool(forKey: "sd-acik") }
        set { depo.set(newValue, forKey: "sd-acik") }
    }

    static func gecerli(_ id: String) -> Bool {
        id.range(of: "^[a-z0-9-]{1,120}$", options: .regularExpression) != nil
    }

    /// Uygulamada ekranda olan son dakika haberi; bunun için ayrıca bildirim gösterilmez.
    static func goruldu(_ id: String) {
        guard gecerli(id) else { return }
        depo.set(id, forKey: "sd-son")
        UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [bildirim])
    }

    /// Uygulama açılırken, açılış tamamlanmadan önce çağrılmalıdır.
    static func kaydol() {
        BGTaskScheduler.shared.register(forTaskWithIdentifier: gorev, using: nil) { t in
            kur()
            let calisan = Task {
                let tamam = (try? await denetle()) != nil
                t.setTaskCompleted(success: tamam)
            }
            t.expirationHandler = { calisan.cancel() }
        }
    }

    static func kur() {
        guard acik else { return }
        let r = BGAppRefreshTaskRequest(identifier: gorev)
        r.earliestBeginDate = Date(timeIntervalSinceNow: 15 * 60)
        try? BGTaskScheduler.shared.submit(r)
    }

    static func kapat() {
        acik = false
        BGTaskScheduler.shared.cancel(taskRequestWithIdentifier: gorev)
        UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [bildirim])
    }

    static func denetle() async throws {
        guard acik else { return }
        var istek = URLRequest(url: adres, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        istek.setValue("no-cache", forHTTPHeaderField: "Cache-Control")
        let (veri, yanit) = try await URLSession.shared.data(for: istek)
        guard (yanit as? HTTPURLResponse)?.statusCode == 200, veri.count < 8192,
              let h = try JSONDecoder().decode(Dosya.self, from: veri).haber,
              gecerli(h.id), !h.baslik.isEmpty, h.id != depo.string(forKey: "sd-son"),
              let zaman = ISO8601DateFormatter().date(from: h.zaman), Date().timeIntervalSince(zaman) < 24 * 3600
        else { return }
        let i = UNMutableNotificationContent()
        i.title = "Son dakika"
        i.body = h.baslik
        i.sound = .default
        i.userInfo = ["haber": h.id]
        try await UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: bildirim, content: i, trigger: nil))
        depo.set(h.id, forKey: "sd-son")
    }

    #if DEBUG
    /// Sanal telefonda deneme: "-sonDakikaDene" ile açılınca sessiz izin alır, denetimi bir kez çalıştırır ve sonucu Documents klasörüne yazar.
    static func dene() {
        guard ProcessInfo.processInfo.arguments.contains("-sonDakikaDene") else { return }
        Task {
            let m = UNUserNotificationCenter.current()
            let izin = (try? await m.requestAuthorization(options: [.alert, .sound, .provisional])) ?? false
            acik = true
            depo.removeObject(forKey: "sd-son")
            var hata = ""
            do { try await denetle() } catch { hata = "\(error)" }
            try? await Task.sleep(nanoseconds: 700_000_000)
            let gelen = await m.deliveredNotifications().map { $0.request.content.body }
            let sonuc = "izin=\(izin) bildirim=[\(gelen.joined(separator: " | "))] hata=[\(hata)]"
            try? sonuc.write(to: URL.documentsDirectory.appending(path: "son-dakika-deneme.txt"), atomically: true, encoding: .utf8)
        }
    }
    #endif
}

/// Sitedeki js/uygulama.js ile son dakika bildirimi arasındaki köprü.
@objc(SonDakikaPlugin)
class SonDakikaPlugin: CAPPlugin, CAPBridgedPlugin, NotificationHandlerProtocol {
    let identifier = "SonDakikaPlugin"
    let jsName = "SonDakika"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "durum", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ac", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "kapat", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "goruldu", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ayarlar", returnType: CAPPluginReturnPromise)
    ]

    override func load() {
        bridge?.notificationRouter.localNotificationHandler = self
        SonDakika.kur()
    }

    private func bildir(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().getNotificationSettings { a in
            let var_ = a.authorizationStatus == .authorized || a.authorizationStatus == .provisional
            let izin = var_ ? "var" : a.authorizationStatus == .notDetermined ? "sor" : "yok"
            call.resolve(["acik": SonDakika.acik && var_, "izin": izin])
        }
    }

    @objc func durum(_ call: CAPPluginCall) { bildir(call) }

    @objc func ac(_ call: CAPPluginCall) {
        SonDakika.goruldu(call.getString("id") ?? "")
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { [weak self] izin, _ in
            if izin {
                SonDakika.acik = true
                SonDakika.kur()
            }
            self?.bildir(call)
        }
    }

    @objc func kapat(_ call: CAPPluginCall) {
        SonDakika.kapat()
        bildir(call)
    }

    @objc func goruldu(_ call: CAPPluginCall) {
        SonDakika.goruldu(call.getString("id") ?? "")
        call.resolve()
    }

    @objc func ayarlar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let u = URL(string: UIApplication.openNotificationSettingsURLString) { UIApplication.shared.open(u) }
            call.resolve()
        }
    }

    /// Uygulama öndeyken haber zaten kırmızı bantta görünür; bildirim yalnızca listede durur.
    func willPresent(notification: UNNotification) -> UNNotificationPresentationOptions { [.list] }

    func didReceive(response: UNNotificationResponse) {
        guard let id = response.notification.request.content.userInfo["haber"] as? String, SonDakika.gecerli(id) else { return }
        notifyListeners("haberAc", data: ["id": id], retainUntilConsumed: true)
    }
}

/// Uygulamanın kendi eklentisini tanıtan köprü ekranı.
class KopruEkrani: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(SonDakikaPlugin())
    }
}
