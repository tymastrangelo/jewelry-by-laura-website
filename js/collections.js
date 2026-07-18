/* =====================================================================
   collections.js  ·  single source of truth for the jewelry shown on site
   ---------------------------------------------------------------------
   Laura's future webmaster (Tyler) edits THIS file to change what appears
   on the home preview and the Collections page. No markup edits needed.

   Only the three confirmed categories from the BUILD_MANUAL are used:
   Sterling Silver, 14K Gold, Handcrafted and One-of-a-Kind.

   These photos are a SAMPLE of the cases, not live inventory. Metal wording
   in alt text stays descriptive ("silver-tone", "gold-tone") because per-
   piece metal content is not owner-verified (see CLIENT TODO 6). The three
   category headings themselves come from the confirmed Facebook/ review
   sources and are approved.

   To add a piece: drop the photo in /img and add an entry below.
   ===================================================================== */

const COLLECTIONS = [
  {
    id: "sterling-silver",
    label: "Sterling Silver",
    blurb:
      "Bright silver-tone pieces, many of them Marco Island sea life: mermaids, dolphins, starfish, and shells.",
    items: [
      { img: "img/mermaid-necklace.jpg",       name: "Mermaid necklace",   alt: "Silver-tone mermaid necklace with a turquoise inlay tail and a pearl accent" },
      { img: "img/dolphin-larimar.jpg",         name: "Dolphin pendant",    alt: "Silver-tone dolphin pendant framing a pale blue cabochon stone" },
      { img: "img/silver-octopus-set.jpg",      name: "Sea life pendants",  alt: "Silver-tone octopus, shark tooth, and starfish pendant necklaces" },
      { img: "img/dolphin-pendants.jpg",        name: "Dolphin trio",       alt: "Pavé dolphin pendants on fine chains in silver, rose, and gold tones" },
      { img: "img/starfish-necklaces.jpg",      name: "Starfish necklaces", alt: "Pavé starfish necklaces in silver, rose gold, and gold tones with a pearl drop" },
      { img: "img/blue-triangle-necklace.jpg",  name: "Blue stone collar",  alt: "Necklace of deep blue triangular stones edged in pavé on a silver-tone chain" }
    ]
  },
  {
    id: "14k-gold",
    label: "14K Gold",
    blurb:
      "Warm gold-tone pieces, from brushed discs and chain fringe to gold sea-life pendants.",
    items: [
      { img: "img/gold-fringe-earrings.jpg",    name: "Chain fringe earrings", alt: "Gold-tone chain fringe drop earrings with a clear stone, shown with a matching ring" },
      { img: "img/brushed-gold-set.jpg",        name: "Brushed disc set",      alt: "Brushed gold-tone disc earrings and a layered disc necklace" },
      { img: "img/seahorse-pendants.jpg",       name: "Seahorse pendants",     alt: "Pavé seahorse and starfish pendants in gold, silver, and rose gold tones" },
      { img: "img/nautilus-palm-pendants.jpg",  name: "Nautilus and palm",     alt: "Pavé nautilus shell and palm tree pendants in silver, rose, and gold tones" },
      { img: "img/sanddollar-pendants.jpg",     name: "Sand dollar pendants",  alt: "Sand dollar pendants in gold, silver, and rose gold tones" },
      { img: "img/sealife-pendants.jpg",        name: "Sea life pendants",     alt: "Sea turtle, dolphin, shell, and fish pendants in silver, rose, and gold tones" }
    ]
  },
  {
    id: "handcrafted",
    label: "Handcrafted and One-of-a-Kind",
    blurb:
      "The pieces customers call one of a kind: gemstone and pavé work, natural shells, and handcrafted lines including pieces made in Austria.",
    items: [
      { img: "img/gemstone-pendants.jpg",       name: "Gemstone pendants",     alt: "Group of pendant necklaces with turquoise, pink, green, and pearl stones in pavé settings" },
      { img: "img/gemstone-earrings.jpg",       name: "Gemstone drops",        alt: "Faceted gemstone drop earrings in blue, purple, red, and amber with pavé caps" },
      { img: "img/pave-drop-set.jpg",           name: "Pavé drop set",         alt: "Black and white pavé drop earrings with a matching pendant necklace" },
      { img: "img/pearl-teardrop-earrings.jpg", name: "Mother-of-pearl drops", alt: "Mother-of-pearl teardrop drop earrings framed in pavé, in white and smoky shades" },
      { img: "img/turquoise-deco-set.jpg",      name: "Turquoise deco set",    alt: "Turquoise and white art deco earrings, ring, and cuff bracelet" },
      { img: "img/pave-cuffs.jpg",              name: "Pavé cuffs",            alt: "Crystal pavé cuff bracelets set with black stones and baroque pearls, with matching earrings" },
      { img: "img/crystal-wire-necklace.jpg",   name: "Crystal wire necklace", alt: "Sculptural silver-tone wire necklace set with multicolored crystals and pearls" },
      { img: "img/shell-necklaces.jpg",         name: "Natural shell necklaces", alt: "Row of natural seashell pendant necklaces on fine chains" }
    ]
  }
];

if (typeof window !== "undefined") { window.COLLECTIONS = COLLECTIONS; }
