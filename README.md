# Kaamelott, Best Punchline

The Round Table, dice game, quiz, sound buzzer and public API.

The website for test https://kaamelott.xyz

## Installation

Requires Node.js 20+ and a MySQL database (dump in `data/kaamelott.sql`).

```bash
cp .env.example .env   # then fill in the values
npm install
npm run dev            # development, auto-reload
npm start              # production
```

## Pages

| URL | What it does |
| --- | --- |
| `/` | Round Table, sound library, API docs |
| `/cul-de-chouette` | Dice game against Karadoc |
| `/qui-a-dit-ca` | Quiz: who said it? |
| `/buzzer?s=slug,slug` | Eight-pad soundboard, shareable by link |
| `/citation/:id`, `/son/:slug` | Share pages, each with its own `image.png` |
| `/personnages` | Quotes by character |
| `/citations-latines` | Loth's fake Latin, word by word |
| `/citations-courtes` | One-line quotes |

## Data

- `app/data/soundTitles.js`: proper titles for the sound files. A new MP3 without an entry gets a title from its file name.
- `app/data/soundRules.js`: duplicate files hidden from the library, sounds never picked at random.
- `app/data/quoteFixes.js`: characters for the quotes that have none in the database.
- `app/data/collections.js`: quotes picked for the Latin and one-line pages.
- `app/data/blasons.js`: coats of arms of the nine seats.

Quotes are cleaned when read (wiki markup, spaces); the database is never modified. They are cached for one hour.

## Database

I use mysql and sequelize to manage my database.

### API Quotes

End Points :
```
https://kaamelott.xyz/api/v1/quote/all
https://kaamelott.xyz/api/v1/quote/random
https://kaamelott.xyz/api/v1/quote/:id
```

Response example :
```json
{
    "id": 47,
    "content": " Si Monsieur et Madame préfèrent s'envoyer des fions dans l'intimité, je peux aussi me retirer.",
    "actor": "Vanessa Guedj",
    "characts": "Angharad",
    "author": "Alexandre Astier",
    "season": "Livre II ",
    "episode": " 37 : La Joute Ancillaire"
}
```

### API SOUND
  
  End Points :
  ```
  https://kaamelott.xyz/api/v1/sound/all
  https://kaamelott.xyz/api/v1/sound/random
  https://kaamelott.xyz/api/v1/sound/:text
  ```

  Response example :
  ```json
  {
      "name": "le_caca_des_pigeons_c_est_caca_faut_pas_manger.mp3",
      "path": "https://kaamelott.xyz/sounds/le_caca_des_pigeons_c_est_caca_faut_pas_manger.mp3"
  }
  ```