# Leviticus Visual Atlas

Bible Study Guide · edition 1.3.0

This atlas contains fifteen original, editable SVG teaching visuals. It is designed for the offline HTML guide and the printed PDF. The charts explain textual structure, ritual sequence, comparisons, distinctions, and explicitly supported connections to Christ. They are not copied from a teacher’s published chart or notes. The complete generator and the source text are included in the package.

## Reading conventions

- **KJV source:** `source/data/TEXT-PCE.txt`, the bundled Pure Cambridge Edition text. Chart prose is original editorial paraphrase; references direct readers to the full text. Quotation marks identify brief exact phrases where used.
- **Theological framework:** the guide favors dispensational, pretribulational, premillennial interpretation. Explicit biblical identifications are distinguished from typological proposals and future associations. A diagram does not convert an inference into an explicit statement of Scripture.
- **Typography and color:** DejaVu Sans with the established ink, blue, green, and gold guide palette. Color supports the labels; meaning does not depend on color alone. Each SVG contains a title and accessible description.
- **Map restraint:** Leviticus is not a travel narrative. No fabricated route map is added. The priestly access graphic is a conceptual schematic, while the existing tabernacle illustration can supply spatial orientation.
- **Numbering:** verse and chapter numbers are modern navigation aids. The chapter-range outline is an editorial reading structure. The annual feast chart follows the text’s own month numbers and counting instructions.

## Rebuild and inspect

```bash
python source/scripts/make_leviticus_visuals.py
python source/scripts/make_leviticus_visuals.py --render-dir /tmp/leviticus-atlas
```

The generator uses Pillow to measure text against the bundled DejaVu fonts. It checks every text line and drawn element against the final SVG viewBox, parses each SVG as XML, and rejects figures that become excessively tall for the PDF layout. The optional preview step uses PyMuPDF to rasterize the final SVG files for inspection. No network connection is needed to rebuild the charts.

The SVGs preserve real text and vector geometry. Each file can be edited independently; rerunning the generator restores the scripted source version. `source/data/leviticus-visuals.json` records captions, Scripture bases, suggested chapter placements, chart types, interpretive limits, and dimensions.

## Teaching the atlas

### 1. Leviticus: the shape of the book

**File:** `assets/leviticus-book-map.svg`  
**Type:** structure map  
**Suggested chapters:** Book overview / atlas  
**Scripture:** Leviticus 1–27

Eight reading units cover all twenty-seven chapters; chapter 16 brings the sanctuary-cleansing rites into focus.

Use the chapter strip to keep the detailed laws inside the book’s larger movement. The eight units cover all twenty-seven chapters. Chapter 16 is highlighted for its subject, not as a claim that every other chapter forms a formally proven literary chiasm.

**Limits:** This is an editorial reading outline, not an inspired division, dated timeline, or travel map.

### 2. The five principal offerings

**File:** `assets/leviticus-five-offerings.svg`  
**Type:** comparison table  
**Suggested chapters:** 1, 2, 3  
**Scripture:** Leviticus 1–7

The five familiar offering categories differ in their materials, purposes, and treatment; the text also provides specific alternatives.

Begin with materials, purpose, and distinguishing features. Do not start by assigning one doctrinal label to each sacrifice and forcing every verse into it. KJV ‘meat’ in the grain laws is food, not necessarily animal flesh. Leviticus 4:31 and 5:1–13 prevent two common overstatements about sweet savour and sin/trespass terminology.

**Limits:** The table is a guide to the principal laws, not a complete list of every occasion or exception. Leviticus 4:31 describes sin-offering fat as a sweet savour; the usual sweet/non-sweet shorthand is not an absolute textual division. Leviticus 5:1–13 uses trespass language while prescribing sin offerings, including a flour alternative.

### 3. Where do the blood and portions go?

**File:** `assets/leviticus-blood-and-portions.svg`  
**Type:** ritual comparison table  
**Suggested chapters:** 4, 5, 6, 7  
**Scripture:** Leviticus 1–7

A ritual comparison distinguishes blood at the outer altar, blood brought toward the sanctuary, altar burning, outside-camp burning, and priestly or shared food.

Ask where the blood goes, what is burned, and who may eat. These are separate questions. Burning on the altar and burning outside the camp have different places in the rite. The prohibition on eating an offering whose blood enters the sanctuary is explicit in Leviticus 6:30. The poor person’s flour sin offering is an express exception to an overly simple blood-only ritual summary.

**Limits:** This summarizes representative rites; the bird burnt offering and the poor person’s flour sin offering have distinct procedures. A sin offering whose blood is brought into the sanctuary is not eaten (Leviticus 6:30).

### 4. Who does what in a burnt offering?

**File:** `assets/leviticus-ritual-roles.svg`  
**Type:** two-lane ritual sequence  
**Suggested chapters:** 1, 6  
**Scripture:** Leviticus 1:3–9; Leviticus 1:14–17; Leviticus 2:1–3

Two lanes distinguish the worshipper’s stated actions from the priests’ handling of blood, altar preparation, and altar burning.

Read vertically to see why the offerer is not a spectator and why the priest’s role remains distinct. This chart is expressly confined to the cattle burnt offering. Birds and grain have their own instructions. The hand-laying text is shown with acceptance and atonement without claiming that every instance explains a formal transfer of guilt.

**Limits:** This cattle procedure is not a universal template for every offering. The hand on the head is stated with acceptance and atonement in 1:4; the diagram does not assume that every hand-laying text explicitly describes transfer of sins.

### 5. Two distinctions, not one scale

**File:** `assets/leviticus-holiness-and-cleanness.svg`  
**Type:** conceptual distinction diagram  
**Suggested chapters:** 10, 11, 12, 15  
**Scripture:** Leviticus 10:10–11; Leviticus 11:24–28; Leviticus 12; Leviticus 15:31; Leviticus 16:16; Leviticus 21:22; Leviticus 22:1–9

Consecration and ritual cleanness answer different questions. Ordinary bodily events may require purification without implying a personal moral offense.

Keep consecration and purity from collapsing into one moral ladder. Childbirth, ordinary bodily conditions, and some forms of contact can create ritual uncleanness without proving personal wrongdoing. At the same time, Leviticus treats disobedience, sanctuary defilement, and profaning holy things seriously. A priest can retain his office while temporarily restricted from holy food.

**Limits:** Common here explains the KJV contrast unholy; it does not mean morally evil in every use. The chart does not portray defiled holy things as an acceptable condition; sanctuary defilement requires cleansing. Ritual classification is not a modern medical diagnosis or a measure of a person’s dignity.

### 6. Priestly service: preparation and boundaries

**File:** `assets/leviticus-priestly-service.svg`  
**Type:** sequence and access schematic  
**Suggested chapters:** 8, 9, 10, 21  
**Scripture:** Leviticus 8–10; Leviticus 16:2–4, 12–17, 34; Leviticus 21:17–23; Hebrews 9:6–7

A three-stage inauguration sequence is paired with a conceptual diagram of access to the tabernacle and the inner sanctuary.

Compare the seven days of preparation, eighth-day inauguration, and chapter 10 judgment. The lower access bands show relational restrictions rather than measured architecture. The annual inner-sanctuary rite includes prescribed movements and should not be summarized as exactly one physical entry on that day. The adjacent wine instruction does not establish that Nadab and Abihu were drunk.

**Limits:** Access bands are conceptual, not an architectural plan or scale drawing. Once yearly describes the annual inner-sanctuary rite, not a claim of exactly one physical entry during that day. The warning about wine in Leviticus 10:8–11 does not prove intoxication caused Nadab and Abihu’s deaths.

### 7. Examination and re-examination

**File:** `assets/leviticus-examination.svg`  
**Type:** branching decision flow  
**Suggested chapters:** 13  
**Scripture:** Leviticus 13:1–8; Leviticus 13:9–44; Leviticus 13:47–59

The diagram follows the initial white-spot case, including seven-day observation, a second seven-day period, and later re-examination if spreading occurs.

Trace one selected case rather than pretending a compact flowchart reproduces the whole chapter. The two seven-day periods and the possibility of later spreading are essential. Other skin, hair, garment, and house cases require their own verses. The KJV disease vocabulary belongs to the text’s ancient categories and should not be used as a modern clinical protocol.

**Limits:** This diagram covers only Leviticus 13:1–8, not every skin, hair, burn, garment, or house case. KJV leprosy here must not be automatically equated with a single modern disease. This is an ancient priestly classification diagram, not modern medical advice.

### 8. From healing to restored worship

**File:** `assets/leviticus-restoration.svg`  
**Type:** staged restoration flow  
**Suggested chapters:** 14  
**Scripture:** Leviticus 14:1–32; Leviticus 14:33–57

The rite moves from examination outside the camp to the bird ceremony, washing and waiting, and the eighth-day offerings.

Notice the starting condition: the person has healed before the priest begins the cleansing sequence. Follow changes in location and time: outside the camp, entrance to the camp, seven days outside the person’s own tent, and eighth-day worship. The poorer person’s rite changes the cost of the prescribed gifts while retaining the stated blood-and-oil pattern.

**Limits:** Healing precedes the cleansing rite; the ceremony is not presented as a modern medical treatment. The house laws in 14:33–57 are a separate case. The released live bird is part of the purification rite; detailed Christological assignments beyond explicit New Testament teaching are typological inference.

### 9. The Day of Atonement: one rite, two goats

**File:** `assets/leviticus-day-of-atonement.svg`  
**Type:** ritual sequence with parallel roles  
**Suggested chapters:** 16  
**Scripture:** Leviticus 16:1–34; Hebrews 9:7–14, 24–28; Hebrews 13:11–12

The two goats have complementary roles within the people’s sin-offering provision: blood for sanctuary cleansing and a living goat bearing confessed iniquities away.

Read the two goats together under Leviticus 16:5. The slain goat and live goat serve complementary functions. The live-goat confession follows the cleansing of the sanctuary in the narrated sequence. Hebrews supplies the central fulfillment in Christ’s blood, priesthood, and once-for-all work; it does not identify the scapegoat as Satan.

**Limits:** This is a selective ritual sequence, not a count of physical entries into the inner sanctuary. Leviticus 16 does not identify the scapegoat as Satan. The Christological comparison rests on Hebrews; the diagram does not treat every ritual detail as independently decoded prophecy.

### 10. The appointed times in Leviticus 23

**File:** `assets/leviticus-feast-calendar.svg`  
**Type:** calendar comparison table  
**Suggested chapters:** 23  
**Scripture:** Leviticus 23:1–44

Seven annual observances are arranged by their stated dates or counting basis; the weekly Sabbath is shown separately.

Locate each observance by its actual textual anchor. Do not insert a fixed day number for the firstfruits sheaf without acknowledging the interpretive issue in ‘the morrow after the Sabbath.’ Keep the weekly Sabbath separate from the conventional list of seven annual observances, and keep the eighth-day assembly distinct from the seven days of Tabernacles.

**Limits:** The wave-sheaf date is stated relative to the Sabbath; the chart does not silently choose among disputed calendar interpretations. This is not a conversion to Gregorian dates, a rapture timetable, or a prediction for a modern year. The eighth-day assembly is distinguished from the seven days of Tabernacles.

### 11. Feasts and fulfillment: weigh each connection

**File:** `assets/leviticus-feasts-and-fulfillment.svg`  
**Type:** evidence comparison table  
**Suggested chapters:** 23  
**Scripture:** Leviticus 23; 1 Corinthians 5:7–8; 1 Corinthians 15:20–23; Acts 2:1–4; 1 Thessalonians 4:16–17; Hebrews 9:7–14; Romans 11:25–29; Zechariah 12:10; Zechariah 14:16–19

The chart identifies direct New Testament Christology and future prophetic statements while distinguishing the guide’s dispensational synthesis from explicit feast identifications.

Compare the kind of evidence, not merely an attractive sequence. Paul explicitly calls Christ our Passover; Acts explicitly places Pentecost at the giving of the Spirit; Zechariah explicitly describes future Tabernacles worship. A proposed equation of Trumpets with a rapture date does not have that same explicit status. The framework remains pretribulational and premillennial without a hidden calendar claim.

**Limits:** The preferred pretribulational, premillennial reading is a synthesis, not a claim that Leviticus 23 explicitly dates the rapture. An explicit resurrection firstfruits image does not, by itself, settle all ancient calendar questions. The future significance of Atonement for Israel is an association across passages, distinct from Hebrews’ direct explanation of Christ’s sacrifice.

### 12. Sabbath rhythms and the Jubilee

**File:** `assets/leviticus-sabbath-and-jubilee.svg`  
**Type:** counting and cycle diagram  
**Suggested chapters:** 25  
**Scripture:** Leviticus 23:3; Leviticus 25:1–22; Deuteronomy 15:1–3

Nested counting diagrams show six-and-one rhythms and seven sabbaths of years followed by the sanctified fiftieth year, with the stated agricultural provision.

Count only what the text supplies: six plus one, seven sabbaths of years, forty-nine counted years, and the sanctified fiftieth. The figure does not manufacture a known starting date or settle all reconstructions of later cycle counts. Deuteronomy 15’s seventh-year debt release is distinguished from Jubilee instead of being silently merged with it.

**Limits:** This displays the stated forty-nine-year count and fiftieth-year Jubilee; it does not settle disputed reconstructions of how subsequent cycles were counted. No historical starting date or modern Jubilee date is asserted. The seventh-year debt release in Deuteronomy 15 is distinct from Leviticus 25’s Jubilee laws.

### 13. Redemption: what returns, and on what terms?

**File:** `assets/leviticus-redemption.svg`  
**Type:** legal distinctions and typology table  
**Suggested chapters:** 25, 27  
**Scripture:** Leviticus 25:23–55; Leviticus 27:16–25; Ruth 4:3–17; Hebrews 2:14–17; 1 Peter 1:18–19; Galatians 3:13–14

A comparison of land, houses, and service shows why the Jubilee is not a blanket rule that every possession, every servant, and every debt is released in the same way.

The exceptions are part of the teaching. Fields, village houses, walled-city houses, Levite houses, and Israelite service do not follow an identical rule. Foreign bondservants have a different provision in 25:44–46. Ruth’s family redemption and the New Testament’s redemption language illuminate Christ without turning every civil clause into an explicit messianic prediction. Vowed fields in chapter 27 require their own laws.

**Limits:** The chart describes ancient Israelite covenant law; it does not endorse the institution of slavery. Foreign bondservants in 25:44–46 are not included in the same Israelite Jubilee-release rule. Vowed fields in Leviticus 27 have additional rules and must not be treated as ordinary land sales. The Christ connection is theological typology supported by the cited New Testament texts, not an exact identity of every civil provision.

### 14. Leviticus 26: covenant outcomes

**File:** `assets/leviticus-covenant-outcomes.svg`  
**Type:** branching covenant sequence  
**Suggested chapters:** 26  
**Scripture:** Leviticus 26:1–46; 2 Chronicles 36:20–21; Romans 11:25–29

A branching comparison follows blessings for obedience, increasingly severe covenant discipline after repeated refusal, and the promises of covenant remembrance.

Read the repeated conditional refusals that move the chapter through increasingly severe discipline. The ending is indispensable: confession, humility, remembered patriarchal covenants, and God’s refusal to utterly destroy His people or break His covenant. The guide’s future-Israel reading draws a canonical connection with Romans 11; repeated ‘seven times’ is not a standalone date-setting formula.

**Limits:** The sanctions address Israel under the covenant; the chart does not turn them into a mechanical promise of wealth or health to every believer. The repeated sevenfold language is not, by itself, a formula for assigning modern prophetic dates. The future national-restoration connection is the guide’s dispensational reading in conversation with Romans 11; it is distinguished from the direct statements of Leviticus 26.

### 15. Leviticus and the better work of Christ

**File:** `assets/leviticus-and-hebrews.svg`  
**Type:** canonical comparison table  
**Suggested chapters:** 16, 17  
**Scripture:** Leviticus 4:11–12; Leviticus 16; Hebrews 7:23–28; Hebrews 9:1–14, 24–28; Hebrews 10:1–22; Hebrews 13:11–13

Six explicit comparisons in Hebrews connect Levitical priesthood and sacrifice to the living High Priest, His own blood, heavenly access, and His once-for-all offering.

Use this chart as the anchor for messianic interpretation. Each row rests on an express comparison made in Hebrews: the living High Priest, the once-for-all offering, His own blood, the heavenly sanctuary, suffering outside the gate, and confidence to draw near. Detailed devotional correspondences elsewhere should be identified as typology or inference rather than given the same evidential weight.

**Limits:** The comparisons are anchored in Hebrews; they do not license an invented prophetic meaning for every material, number, or movement. The Levitical rites had their commanded covenant function, while Hebrews distinguishes that function from Christ’s completed work.

## Editorial validation

All fifteen SVGs are generated with measured text wrapping and checked for XML validity and canvas bounds on every build. These checks cannot replace visual review of the final HTML and PDF layouts. The source and captions state the limits of condensed charts so that a schematic does not overrule the fuller biblical text.
