// Horse Hunt settings. This is the only file you need to edit.
window.HUNT_CONFIG = {
  // Supabase connection. Leave both empty to run without a database
  // (the game still works; nothing is sent to the roster).
  supabaseUrl: "https://xrzmywbcpbxvtnhtzygu.supabase.co",
  supabaseKey: "sb_publishable_NT2vdDqf_QyeYA1YsImiaQ_oa73JmjD",

  // true = the game opens in practice mode (pretend scans, nothing saved to the roster).
  // Set to false before the event. Adding ?practice=1 to the address always forces practice mode.
  practiceDefault: false,

  // Optional: lock the "Start the hunt" button until this time, for example "2026-12-15T10:00:00-05:00".
  // Leave as null for no lock.
  startNotBefore: null,

  eventPlace: "Clarcona Horse Park",

  // Shown in the directions as "Be back at the tent no later than ...".
  backBy: "11:30 am",

  // The headline when a player scans a horse out of turn. "Nay" was Jennifer's suggestion;
  // the sentence under it starts with "Not yet." Change to "Not yet" for the plain version.
  notYetTitle: "Nay!",

  // Do not edit below this line. The QR codes are tied to these values.
  organizerCodeHash: "d2b90f36595f89839839a06e7289415ab4bba942bc54300f3ea4d59c4f804b55",
  horses: [
      {
          "name": "Hey You",
          "img": "horses/hey-you.jpg",
          "hash": "d310eb284fa37bc27d47f8e2346395085c3652ba6525eed84995152976b0b3b1"
      },
      {
          "name": "Bean",
          "img": "horses/bean.jpg",
          "hash": "3747b8b8284d8ea337996b4dc9e7045625a002278f64df9a272589e3b934b118"
      },
      {
          "name": "Booger",
          "img": "horses/booger.jpg",
          "hash": "75ef040f10b37fd82901e3c7e7427fa1f7c17553e920458e98bbd0c7accfa391"
      },
      {
          "name": "Chico",
          "img": "horses/chico.jpg",
          "hash": "dcc0e788869172b4d896359af3b1af462dd82089ea7fda9ae613a7e376ef2c11"
      },
      {
          "name": "Chewbacca",
          "img": "horses/chewbacca.jpg",
          "hash": "706daa4b0091a03ca4cbd6a711d622e7963f5faf6be29beb17def499f158befe"
      },
      {
          "name": "Luna",
          "img": "horses/luna.jpg",
          "hash": "0f5e6fd76af8c6f6cf6a02543c44db4351317f5090c9753e0609ba1815386b7c"
      },
      {
          "name": "Oak",
          "img": "horses/oak.jpg",
          "hash": "53975c7666d388d47e614ab4595f6ad8e8967dc5be10e0112900a8a3381e0303"
      },
      {
          "name": "Juliet",
          "img": "horses/juliet.jpg",
          "hash": "028d3e17bafa4feb87170ef001561978aa8fb7b7ad1f20c9dfa8df3156468d27"
      },
      {
          "name": "Night Rider",
          "img": "horses/night-rider.jpg",
          "hash": "f2d36d6f88603f220a5936dc17674dae739232987ed79bfed3a5ca41caa88ff5"
      },
      {
          "name": "BoJack",
          "img": "horses/bojack.jpg",
          "hash": "89028d2fc680cf51ea510338e794152a79b2d198c9f17cc40b885932037abfa3"
      },
      {
          "name": "Bill",
          "img": "horses/bill.jpg",
          "hash": "6f30903a7e27329a440edc7f06d7f3c12aa2a8995e19f3d0d85fc43a73d5a1e4"
      },
      {
          "name": "Ghost Zapper",
          "img": "horses/ghost-zapper.jpg",
          "hash": "37aa79b3c4b7eb2dcaa504ace73016bc8cac8c97099e1c5228261984052c4494"
      },
      {
          "name": "Cow",
          "img": "horses/cow.jpg",
          "hash": "619318289dc015a7966f80924bf93c7a3de7cf66d7286d1c538c536a818ee4e8"
      },
      {
          "name": "Veno",
          "img": "horses/veno.jpg",
          "hash": "33141171682c6c9184e749ad35d3a284ab1989be4f41cb57f5d644051d152207"
      }
  ]
};
