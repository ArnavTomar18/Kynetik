export const SCREENS=[
['welcome','Sign in','Google sign-in is the entry point. Workouts stay on the device and sync to your account.'],
['home-dark','Home','Weekly goal, streaks, recent activity and quick actions.'],
['track-dark','Track','Choose Run, Walk or Cycle, or open Gym log and the Home workout library.'],
['run','Live tracking','Map, elapsed and moving time, smoothed pace, speed and estimated calories. Map location blurred here.'],
['library','Home workout library','20 coachable movements in groups, each with instructions and an on-device camera Pose Coach.'],
['gym','Gym log','Exercises, sets, weight, reps, RPE, templates and a 60-second rest timer.'],
['history-dark','History','Saved activities filtered by type and period, with streaks.'],
['analytics-week-dark','Analytics','Day, Week, Month and Lifetime summaries, compared with the previous period.'],
['settings-dark','Settings','Themes, fonts, units, reminders and data controls.']]
export const HERO=['home-dark','track-dark','analytics-week-dark','settings-dark']
export const STORES=['Samsung Galaxy Store','Xiaomi GetApps','OPPO / OnePlus / Realme App Market','Vivo V-Appstore','Google Play','Amazon Appstore','Huawei AppGallery']
export const FLOW=[
['You','Start a run, log a lift or open Pose Coach. Permissions (location, camera, notifications) are asked only when you use that feature.'],
['Kynetik app','A native Android app. Screens read from the phone first, so saving a workout works offline.'],
['Sign-in and consent','Google sign-in, then you accept the Privacy Policy and Terms. Home opens only after the server confirms your acceptance.'],
['Phone storage','Activities, routes and profile are saved locally (Room/SQLite). "Saved on this phone" is not the same as "synced".'],
['Background sync','WorkManager uploads pending records and retries. Android battery rules can delay it, so timing is never guaranteed.'],
['Backend API','A Spring Boot service verifies Google tokens and keeps every request scoped to your account over HTTPS.'],
['PostgreSQL','Production database for profiles, activities, route points, device tokens and consent receipts.'],
['Analytics','Summaries are calculated from your saved activity records. An empty chart means no records in that period.']]
export const FAQ=[
['Does Kynetik need Google sign-in?','Yes. Sign-in links your profile and workouts to your account.'],
['Does Pose Coach upload my video?','No. Camera frames are processed on your phone and are not intentionally saved or uploaded. A workout summary such as exercise and reps may be saved.'],
['Why is GPS distance different from another app?','GPS is an estimate affected by signal, buildings, trees, weather and phone placement.'],
['Why is an activity missing on another device?','It may still be pending sync. Check your connection and use "Sync saved workouts now" in Settings. Keep the app installed until it syncs.'],
['Does logout delete my account?','No. Use Settings > Permanently delete account. Uninstalling does not delete cloud records either.'],
['Is Pose Coach medical advice?','No. Kynetik is a general fitness aid, not medical care or a safety supervisor.']]
export const DOCS=[
['overview','Overview','Kynetik (Bala Fitness) is an Android fitness tracker for outdoor activity, strength logging and coached home workouts. Version 0.1.0 is a development version and is not yet on any store.'],
['features','Feature guide','Track records runs, walks and cycling with GPS while a session is active. Gym Log records exercises, sets, reps, weight and RPE, with templates. The Home workout library has 20 coachable movements plus 2 full-body conditioning movements (Burpees and Mountain Climbers). Analytics cover Day, Week (Monday to Sunday), Month and Lifetime. Settings cover units, themes, reminders and account deletion.'],
['how','How Kynetik works','Workouts are saved on the phone first, then synced to your account when you are online. See the interactive flow above. Pose Coach uses CameraX and on-device MediaPipe landmarks.'],
['tech','Technology overview','Android app in Java with XML layouts, Material 3, Room, WorkManager, CameraX, MediaPipe and Firebase Messaging. Backend in Java 17 and Spring Boot with PostgreSQL. Session tokens are short-lived and refresh tokens rotate.'],
['platforms','Supported platforms','Android only today (minimum SDK 26). Store listings are planned and none is live yet. See the Stores section.'],
['start','Getting started','Sign in with Google, enter your profile, accept the Privacy Policy and Terms, then open Home. Grant location only when you start an outdoor session and camera only when you open Pose Coach.'],
['faq','FAQ',FAQ.map(f=>f[0]+' '+f[1]).join(' ')],
['roadmap','Product roadmap','Available: none in a released build yet. In progress: public legal pages, store media, real-device testing of GPS, camera, sync and reminders. Planned: store submissions. Under consideration: payments, which need a business decision first.'],
['release','Release notes','0.1.0 (development): tracking, gym log, home workouts with Pose Coach, analytics, reminders, push registration, sync and consent recording. Not published to any store. Export and import of data are shown as "coming in a later update" in the app.']]

