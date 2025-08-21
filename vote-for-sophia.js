import puppeteer from "puppeteer";

const cookies = [
  {
    domain: ".denik.cz",
    expirationDate: 1774700232.184281,
    hostOnly: false,
    httpOnly: false,
    name: "mid",
    path: "/",
    sameSite: "no_restriction",
    secure: true,
    session: false,
    storeId: "0",
    value: "9294836082832958438",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1790321523.129587,
    hostOnly: false,
    httpOnly: false,
    name: "_ga",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "GA1.1.165020651.1755761414",
  },
  {
    domain: "plzensky.denik.cz",
    expirationDate: 1755763323,
    hostOnly: true,
    httpOnly: false,
    name: "_sp_ses.0aec",
    path: "/",
    sameSite: "no_restriction",
    secure: true,
    session: false,
    storeId: "0",
    value: "*",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1787383815,
    hostOnly: false,
    httpOnly: false,
    name: "euconsent-v2",
    path: "/",
    sameSite: "lax",
    secure: false,
    session: false,
    storeId: "0",
    value:
      "CQWf88AQWf88AAHABBENB4FgAP_gAEPgAATIJpwKwAAgAKAAgABWAC4AMwAcAB0AEAAJAAUAAtABkADQAIoATAAqgBbAC8AICAQYBCACKAEcAJ0AdwA8QCOgFIALqAZwA04COgE2gKkAVkAtQBbgC4QF5gMZAZIA7oCEgEZgJpgZJAWAAqABcADgAIAASAAyABoAEwAKoAfgBCACOAHcARYAjoCbQFSAKyAWoAtwBeYDJAAA.f_wACHwAAAAA",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1763537415,
    hostOnly: false,
    httpOnly: false,
    name: "_gcl_au",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "1.1.266983340.1755761415",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1789889415,
    hostOnly: false,
    httpOnly: false,
    name: "__gfp_64b",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value:
      "fPi7Ar.otkDvV.8HfS4oKY6qa2nlwTEGRyL9DMu_C1j.H7|1755761415|2|||8:2:32",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1789889420,
    hostOnly: false,
    httpOnly: false,
    name: "_pcid",
    path: "/",
    sameSite: "lax",
    secure: true,
    session: false,
    storeId: "0",
    value: "%7B%22browserId%22%3A%22mel30iz88uzo4hza%22%7D",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1789889458,
    hostOnly: false,
    httpOnly: false,
    name: "cX_P",
    path: "/",
    sameSite: "unspecified",
    secure: true,
    session: false,
    storeId: "0",
    value: "mel30iz88uzo4hza",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1789889420,
    hostOnly: false,
    httpOnly: false,
    name: "_pctx",
    path: "/",
    sameSite: "lax",
    secure: true,
    session: false,
    storeId: "0",
    value:
      "%7Bu%7DN4IgrgzgpgThIC4B2YA2qA05owMoBcBDfSREQpAeyRCwgEt8oBJAEzIEYOAWABgHZeATgAcANgCsE7tIm8RvbiAC%2BQA",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1787297416,
    hostOnly: false,
    httpOnly: false,
    name: "_clck",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "4gn0iw%5E2%5Efyn%5E0%5E2059",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1789457479,
    hostOnly: false,
    httpOnly: false,
    name: "cto_bundle",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value:
      "-shjSV9SS1VhOVlGWUdLZlhDOGFEMnRiZGFsJTJGSlFxaUFHWElmQ3FEQW0zaVRaNTNYMVlORktnbzlRTXFEdVlNb0djWE16ME9Wb0ElMkZZWElWbHMzQ2NQVUVxUzFIWEo2UVVUcU9jMVpmNExTYkFTWUZDRzF4eWxaQzAzTTVpYUU1WEpLWTRnaU1DeUdhUGhZdjg0aURiRTF4V2Q0S1RKSVlWNFRkN0RPaCUyRnUwVEdIU3BLZ2RHd0F5UE52VmVpRnh3JTJGU0xwQzFFb3AlMkZpc20yN3QzTHhuOW1QMnFJQSUzRCUzRA",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1758439922.70578,
    hostOnly: false,
    httpOnly: false,
    name: "vlm_token",
    path: "/",
    sameSite: "lax",
    secure: false,
    session: false,
    storeId: "0",
    value:
      "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJhMjJiNjUwNjIwMDA0NmIyZDkzNmE4YWMyMDRjN2UyZiIsImp0aSI6ImY0OTI0OTBlOTZkOTgyNGE0OGQyNDk1N2ZjMjBmZGQ1MDRkODY2ZDlkODU3ZTI0MGE5ZTU2MzMxZjM3OWIwOTg5YzU4YjI5MTdlMzY1NzI4IiwiaWF0IjoxNzU1NzYxNTE5LjM1NjY4MywibmJmIjoxNzU1NzYxNTE5LjM1NjY4NiwiZXhwIjoxNzU2NjI1NTE5LjMzMzE5Mywic3ViIjoiemliYnlrYXJlbEBnbWFpbC5jb20iLCJzY29wZXMiOlsiZW1haWwiLCJvcGVuaWQiLCJ1c2VyX2luc2VydCIsInVzZXJfaW5zZXJ0X2Zyb21fY2R1IiwidXNlcl9jaGFuZ2VfY29udGFjdF9lbWFpbCIsInVzZXJfdXBkYXRlX2NkdV9pZCIsInNlbmRfZm9yZ290dGVuX3Bzd19tYWlsIiwiY3BleCJdfQ.gJEphCjr8wI9OYCRdeAKHbudz9k3Ww95U1nWA7x0y3zWCqTAZ3NHWvNAipRB9mtI20gsjCGuR8fyEHqJigFEVytf1REwEU9qp4jRH3dlw81ucPL1tnySCg9KAp4AhTjRz7TI4WA9qvP6SLO-HEEV5sIhrGgYLFHUzSiTPfS1McRBO7yaWS0h5g3eN41DtRFonUHDiWd14c9WSzWmGqUP6WAD9tnP0qGFT9nhKiy2u84IH0gGGiuzbqUgUPqYCNlF0DiteuWq0EK6lgWqMDz9V-X2abIeQQp6wIY9i2sj1E_wwketun_soDzcd7FRvExYlISdLwnBwqaPn6rOZWWXZg",
  },
  {
    domain: "plzensky.denik.cz",
    expirationDate: 1755762122,
    hostOnly: true,
    httpOnly: false,
    name: "vlm_login",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "1",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1790321523.095158,
    hostOnly: false,
    httpOnly: false,
    name: "_ga_JRVFB06CW4",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "GS2.1.s1755761413$o1$g1$t1755761521$j36$l0$h0",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1790321523.275051,
    hostOnly: false,
    httpOnly: false,
    name: "_ga_LZZ6YMHMFR",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "GS2.1.s1755761414$o1$g0$t1755761523$j58$l0$h0",
  },
  {
    domain: "plzensky.denik.cz",
    expirationDate: 1790321523.51299,
    hostOnly: true,
    httpOnly: false,
    name: "_sp_id.0aec",
    path: "/",
    sameSite: "no_restriction",
    secure: true,
    session: false,
    storeId: "0",
    value:
      "6de129ed-d681-4d06-9871-6ffca2d0461a.1755761414.1.1755761524..e0cc3dd7-7b78-4b80-9225-17837d72794a..da583028-b9e2-4b1c-971e-33ba1eee2e90.1755761414338.3",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1790321524.784194,
    hostOnly: false,
    httpOnly: false,
    name: "_ga_3VCJQ02Q38",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "GS2.1.s1755761414$o1$g1$t1755761524$j32$l0$h0",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1755847925,
    hostOnly: false,
    httpOnly: false,
    name: "_clsk",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "bnu58a%5E1755761525861%5E2%5E1%5Eb.clarity.ms%2Fcollect",
  },
  {
    domain: ".denik.cz",
    expirationDate: 1790321528.071799,
    hostOnly: false,
    httpOnly: false,
    name: "_ga_964J8J74CQ",
    path: "/",
    sameSite: "unspecified",
    secure: false,
    session: false,
    storeId: "0",
    value: "GS2.1.s1755761414$o1$g1$t1755761528$j28$l0$h397113682",
  },
];

const url =
  "https://plzensky.denik.cz/prave-jsme-se-narodili/prave-narozena-miminka-porodnice-plzensky-kraj-332025.html";
const xPathButton =
  "/html/body/div[3]/div[2]/div[5]/div[1]/main/div[4]/div[3]/div/div[2]/div/div[19]/div[2]/button";

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400; // kolik px scrollovat po krocích
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        const buttons = document.querySelectorAll(".survey__answer-btn.button");

        if (buttons.length) {
          clearInterval(timer);
          resolve();
        }
      }, 300); // 0.3s pauza mezi kroky
    });
  });
}

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

// nastavení cookies
await page.setCookie(...cookies);

// otevření stránky
await page.goto(url, { waitUntil: "networkidle2" });

async function vote() {
  await page.reload();
  await autoScroll(page);
  await page.evaluate(async () => {
    const counter = localStorage.getItem("counter")
      ? parseInt(localStorage.getItem("counter"))
      : 0;

    try {
      const buttons = document.querySelectorAll(".survey__answer-btn.button");
      const button = buttons[18];

      if (button) {
        button.scrollIntoView({ behavior: "smooth", block: "center" });
        await button.click();
        console.log(`>>> Hlasováno (${counter})`, new Date().toISOString());
        localStorage.setItem("counter", (counter + 1).toString());
      } else {
        console.log(">>> ERROR: Tlačítko se nenašlo!");
      }
    } catch (err) {
      console.error(">>> ERROR: Chyba při kliknutí:", err);
    }
  });
}

// spustit hned při startu
vote();

// a pak každých 5 minut
setInterval(() => vote(), 5 * 60 * 1000 + 10000);
