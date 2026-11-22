// 開催日程データ(毎週月曜日0時に申込みフォームの内容から自動更新)
// full: true にすると「満席」と表示され、予約ボタンが押せなくなります
// 開催日を過ぎた回は自動で表示されなくなります
const UPDATED = "2026-11-23";

const EVENTS = [
  { date: "2026-11-28", start: "10:30", end: "11:40", pref: "広島", city: "広島市", venue: "南区民文化センター", address: "広島市南区比治山本町16-27", full: false },
  { date: "2026-11-28", start: "13:00", end: "14:10", pref: "広島", city: "広島市", venue: "佐伯区民文化センター", address: "広島市佐伯区五日市中央6-1-10", full: false },
  { date: "2026-11-28", start: "15:30", end: "16:40", pref: "広島", city: "広島市", venue: "東区民文化センター", address: "広島市東区東蟹屋町10-31", full: false },
  { date: "2026-11-29", start: "11:00", end: "12:00", pref: "大阪", city: "大阪市", venue: "港区民センター", address: "大阪市港区磯路1-7-17", full: false },
  { date: "2026-11-29", start: "13:00", end: "14:00", pref: "大阪", city: "大阪市", venue: "西淀川区民会館", address: "大阪市西淀川区大和田2-5-7", full: false },
  { date: "2026-12-05", start: "11:00", end: "12:00", pref: "大阪", city: "大阪市", venue: "東成区民センター", address: "大阪市東成区大今里西3-2-17", full: false },
  { date: "2026-12-12", start: "10:30", end: "11:30", pref: "兵庫", city: "西宮市", venue: "市民・大学共創プラザ", address: "兵庫県西宮市北口町1-2 ACTA西宮東館6階", full: false },
  { date: "2026-12-12", start: "13:00", end: "14:00", pref: "兵庫", city: "宝塚市", venue: "中央公民館", address: "兵庫県宝塚市末広町3-53", full: false },
  { date: "2026-12-12", start: "15:00", end: "16:00", pref: "兵庫", city: "伊丹市", venue: "東リ いたみホール", address: "兵庫県伊丹市宮ノ前1-1-3", full: false },
  { date: "2026-12-20", start: "10:30", end: "11:30", pref: "兵庫", city: "明石市", venue: "ウィズあかし", address: "兵庫県明石市東仲ノ町6-1 アスピア明石北館7〜9階", full: false },
  { date: "2026-12-20", start: "13:00", end: "14:00", pref: "兵庫", city: "姫路市", venue: "姫路市市民会館", address: "兵庫県姫路市総社本町112", full: false },
  { date: "2026-12-27", start: "13:00", end: "14:00", pref: "大阪", city: "高槻市", venue: "クロスパル高槻", address: "大阪府高槻市紺屋町1-2", full: false },
  { date: "2026-12-27", start: "15:00", end: "16:00", pref: "大阪", city: "高槻市", venue: "安満遺跡公園", address: "大阪府高槻市八丁畷町12-3", full: false },
  { date: "2027-01-16", start: "11:00", end: "12:00", pref: "大阪", city: "大阪市", venue: "淀川区民センター", address: "大阪市淀川区野中南2-1-5", full: false },
  { date: "2027-01-16", start: "13:00", end: "14:00", pref: "大阪", city: "大阪市", venue: "東淀川区民会館", address: "大阪市東淀川区東淡路1-4-53", full: false },
  { date: "2027-01-16", start: "16:00", end: "17:00", pref: "大阪", city: "大阪市", venue: "大正会館", address: "大阪市大正区千島2-6-15", full: false },
  { date: "2027-01-31", start: "11:00", end: "12:00", pref: "大阪", city: "池田市", venue: "池田市民文化会館(アゼリアホール)", address: "大阪府池田市天神1-7-1", full: false },
  { date: "2027-01-31", start: "13:00", end: "14:00", pref: "大阪", city: "茨木市", venue: "おにクル", address: "大阪府茨木市駅前3-9-45", full: false },
  { date: "2027-01-31", start: "15:00", end: "16:00", pref: "大阪", city: "吹田市", venue: "千里市民センター", address: "大阪府吹田市津雲台1-2-1 千里ニュータウンプラザ内", full: false },
  { date: "2027-02-06", start: "13:00", end: "14:00", pref: "大阪", city: "大阪市", venue: "天王寺区民センター", address: "大阪市天王寺区生玉寺町7-57", full: false },
  { date: "2027-02-06", start: "14:30", end: "15:30", pref: "大阪", city: "大阪市", venue: "生野区民センター", address: "大阪市生野区勝山北3-13-30", full: false },
  { date: "2027-02-21", start: "11:00", end: "12:00", pref: "兵庫", city: "川西市", venue: "キセラ川西プラザ", address: "兵庫県川西市火打1-12-16", full: false },
  { date: "2027-02-21", start: "13:00", end: "14:00", pref: "大阪", city: "吹田市", venue: "豊一市民センター", address: "大阪府吹田市垂水町1-53-7", full: false },
  { date: "2027-02-21", start: "15:00", end: "16:00", pref: "大阪", city: "吹田市", venue: "千里丘市民センター", address: "大阪府吹田市千里丘上14-37", full: false },
  { date: "2027-02-28", start: "9:30", end: "10:30", pref: "大阪", city: "大阪市", venue: "此花区民ホール", address: "大阪市此花区四貫島1-1-18", full: false },
  { date: "2027-02-28", start: "11:10", end: "12:10", pref: "大阪", city: "大阪市", venue: "西区民センター", address: "大阪市西区北堀江4-2-7", full: false },
  { date: "2027-02-28", start: "13:00", end: "14:00", pref: "大阪", city: "豊中市", venue: "庄内コラボセンター(ショコラ)", address: "大阪府豊中市庄内幸町4-29-1", full: false },
  { date: "2027-02-28", start: "15:00", end: "16:00", pref: "大阪", city: "豊中市", venue: "千里文化センター「コラボ」", address: "大阪府豊中市新千里東町1-2-2", full: false },
  { date: "2027-03-22", start: "9:40", end: "10:40", pref: "大阪", city: "大阪市", venue: "北区民センター", address: "大阪市北区扇町2-1-27", full: false },
  { date: "2027-03-22", start: "11:20", end: "12:20", pref: "大阪", city: "大阪市", venue: "阿倍野区民センター", address: "大阪市阿倍野区阿倍野筋4-19-118", full: false },
  { date: "2027-03-22", start: "13:10", end: "14:10", pref: "大阪", city: "大阪市", venue: "住吉区民センター", address: "大阪市住吉区南住吉3-15-56", full: false },
  { date: "2027-03-22", start: "15:00", end: "16:00", pref: "大阪", city: "大阪市", venue: "中央会館", address: "大阪市中央区島之内2-12-31", full: false },
];
