// הגדרות הדשבורד. זה הקובץ היחיד שצריך לערוך בהתקנה.
window.LAB_CONFIG = {
  // כתובת ה־Web App של Apps Script (נגמרת ב־/exec). כל עוד היא ריקה, הדשבורד במצב צפייה בלבד
  // ומציג את העותק השמור ב־data/shared.json.
  apiUrl: "https://script.google.com/macros/s/AKfycbzBBATsyabbBayWUWZn1D8cSZQCZgscBFTBRC_x9luS3Ar9XzxhGw3ODA9zUXdk4SmEJQ/exec",

  // אותה מחרוזת שמוגדרת כ־EDIT_KEY במאפייני הסקריפט ב־Apps Script.
  // היא מונעת כתיבה מבוטים אקראיים, אבל כל מי שיש לו את קישור האתר יכול לראות אותה ולערוך.
  editKey: "39UbsguYlrKoVJ2Ag6r5KtWJ",

  // גיליון האימות הידני (סשן 7א). הקישור לא סודי: הגיליון משותף רק לאנשים ספציפיים.
  // בסשן 7ב האתר יפתח ממנו את הלשונית של כל שופט (verifySheetUrl + "#gid=<gid>").
  verifySheetUrl: "https://docs.google.com/spreadsheets/d/1ifhKT_dSQIyEQzYFE4y-KbYr6FfX8t2oHgUQHpMhLFY/edit",

  // אנשי הצוות שאפשר לשייך אליהם משימות. אפשר לשנות שמות, אבל לא את ה־id.
  people: [
    { id: "pi", name: "ד\"ר רועי בהרד" },
    { id: "ra", name: "אורי" }
  ]
};
