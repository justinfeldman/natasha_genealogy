"use strict";

// Use the public tree for family links and records.
const stories = (() => {
  const view = $("storiesView");
  const url = story => "#stories/" + story.id;
  const external = (href, label) =>
    `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label}&nbsp;↗</a>`;
  const source = (id, label) => external(records.get(id).url, label);
  const person = (id, label) =>
    `<a href="${personUrl(id)}">${label || escapeHtml(people.get(id).name)}</a>`;
  const record = (id, ref, label) =>
    `<a href="${personUrl(id)}&amp;record=${ref}">${label}</a>`;
  const picture = (name, alt) => ({ src: "images/" + name, alt });
  const scan = (id, alt) => ({ src: "sources/" + records.get(id).local[0], alt });

  function enlargeable({ src, alt }) {
    return `<button class="story-zoom" type="button" aria-label="Enlarge image. ${escapeHtml(alt)}">
      <img src="${src}" alt="${escapeHtml(alt)}"></button>`;
  }

  function figure(images, caption, style = "") {
    return `<figure class="${style}"><div class="story-images">${images.map(enlargeable).join("")}</div>
      <figcaption>${caption}</figcaption></figure>`;
  }

  const collection = [
    {
      id: "deerfield",
      title: "After the Deerfield raid",
      place: "Massachusetts to Québec", date: "1704",
      intro: "Abigail Nims was about three and Josiah Rising was ten when raiders took them from Deerfield. Eleven years later, the two appeared together in a marriage register under new names.",
      ancestors: ["abigail-nims", "josiah-rising"],
      related: ["mehitable-smead", "godfrey-nims", "anastasie-raizenne", "pierre-guay-dit-castonguay", "pierre-castonguay-1754"],
      images: [picture("deerfield-street.jpg", "A tree-lined road between the houses of Old Deerfield on a postcard from about 1910")],
      caption: `Looking north along Old Main Street in Deerfield, about two centuries after the raid. ${external("https://commons.wikimedia.org/wiki/File:Old_Main_Street_Looking_North,_Deerfield,_MA.jpg","Postcard, circa 1910, via Wikimedia Commons")}.`,
      body: `
        <p>One line in a Montréal church book gives us both of Abigail’s names. Back in Massachusetts she was Abigail, the daughter of a shoemaker. Here, on 15 June 1704, the priest called her Marie Élisabeth. He also wrote down where she was living and the name of the woman who had taken her in.</p>
        <p>Abigail and her future husband were Natasha’s eight-times-great-grandparents on her mother’s side. In the winter of 1704 they lived just across the road from each other.</p>
        <h2>On opposite sides of one road</h2>
        <p>${person("josiah-rising")} was from Suffield, in what is now Connecticut. That winter he was staying with a relative in Deerfield, Massachusetts, across from the home of ${person("godfrey-nims")} and ${person("mehitable-smead")}. ${person("abigail-nims")} was their youngest daughter.</p>
        <p>England and France were fighting what English colonists called Queen Anne’s War. For some of the people coming south to attack Deerfield, the conflict was also about the land along the river. English settlers had built the town on the ${external("https://deerfieldraid1704.org/popups/scenes/Attack.html", "homeland of the Pocumtuck people")}. Some Pocumtuck families who had been displaced now lived in communities to the north.</p>
        <p>Before dawn on 29 February 1704, French soldiers and Indigenous allies, including Wôbanaki, Wendat and Kanien’kehá꞉ka (Mohawk) fighters, reached the village. Snow had drifted high against the wooden wall. Some of the attackers climbed over it and opened the gate.</p>
        <p>Three of Abigail’s sisters, Mehitable and the twins Mary and Mercy, died in the burning house. Her older half-sister Thankful survived. One family account says the snow had hidden her little house from view.</p>
        <h2>Three hundred miles north</h2>
        ${figure([picture("march-to-canada.webp", "An illustration of people crossing a snowy hillside among bare trees")],
          `Howard Pyle imagined the march north in 1902, nearly two centuries later. ${source("QC-deerfield", "The French-Canadian Genealogist")} also shows the routes taken by different groups.`, "story-float")}
        <p>The raiders forced more than a hundred captives north through the snow. Among them were Josiah, Abigail, her mother Mehitable and her half-brother Ebenezer. They headed for New France, the French colony that included much of present-day Québec.</p>
        <p>Mehitable was killed on the journey. Abigail and Josiah survived. The children grew up among Mohawk families at Sault-au-Récollet, on Montréal Island. French Catholic priests ran a mission there, a settlement where they taught their religion to Indigenous people.</p>
        <p>Abigail lived with a woman named Ganastarsi. We know her name because the priest included it in the record of Abigail’s baptism, the ceremony welcoming her into the Catholic Church. Josiah was baptized two years later as Ignace.</p>
        ${figure([scan("QC-nims-baptism", "Handwritten French baptism entry naming Abigail and Marie Élisabeth")],
          `Look for “Abigail” and “Marie Elizabeth” near the top. The priest dated the capture to 11 March. France and England used different calendars, so that was the same day as 29 February in Deerfield. ${record("abigail-nims","QC-nims-baptism","Notre-Dame de Montréal, 1704")}.`)}
        <h2>Who went home?</h2>
        <p>Abigail’s half-brother John, captured before the raid, escaped to Massachusetts. Later accounts describe him coming back to ask Abigail to leave with him. She declined. In 1714 Ebenezer went back to Deerfield with his wife and young son.</p>
        <p>On 29 July 1715, a priest at Sault-au-Récollet recorded the marriage of Ignace ShoentakȢanni and Élisabeth TȢatogȢach. The character that looks like an 8 helped French writers represent sounds like <em>ou</em> or <em>w</em> in Indigenous names. The priest identified them both as English captives from Deerfield and wrote that they wanted to stay. Abigail was about fifteen and Josiah twenty-one.</p>
        <p>Even Josiah’s father left the door open. His will offered his son five pounds if he came back to New England. Josiah never collected it.</p>
        <h2>How Rising became Raizenne</h2>
        <p>When the mission moved in 1721, the couple went with it to Lac-des-Deux-Montagnes, the Lake of Two Mountains, near what are now Oka and Kanesatake. They farmed there. In French records the sound of Rising became <em>Raizenne</em>.</p>
        <p>They had at least eight children. Their daughter Marie became the leader of a community of Catholic nuns. Another daughter, ${person("anastasie-raizenne")}, is Natasha’s ancestor. After her first husband died, Anastasie married Pierre Guay <em>dit</em> Castonguay in Montréal in 1750. <em>Dit</em> means “called” and introduces another name a family used.</p>
        <p>Their son was ${person("pierre-castonguay-1754")}. Six generations after him, the name still belonged to Natasha’s grandmother ${person("therese")}.</p>
        <p>Two of Abigail and Josiah’s descendants, Mlina Malette Raizenne and Wilhelmine Raizenne, appear by the picket fence in a ${external("https://deerfieldraid1704.org/popups/artifacts/nimshouse.html","1908 photograph of the family home in Oka")}.</p>
        <aside class="story-note"><h2>More of Abigail and Josiah’s descendants</h2>
          <p>Another descendant wrote ${source("QC-deerfield","the illustrated family history at The French-Canadian Genealogist")}. It includes the wedding entry, a list of their children and the history of the house. Jeff Nims also traces ${external("https://nimsfamily.org/abigail","where Abigail’s descendants settled")} for the Nims Family Association.</p></aside>`,
      sources: [
        source("QC-nims", "Deerfield museum accounts of the Nims family, including John and Ebenezer"),
        source("QC-pierreO", "Anastasie Raizenne’s marriage and children"),
        source("QC-raizenne", "Marie Raizenne in the Dictionary of Canadian Biography")
      ]
    },
    {
      id: "mir",
      title: "The mill by the pond in Mir",
      place: "Mir to New York", date: "1870s–1940s",
      intro: "Khinka pawned her jewelry to pay for her sons’ lessons. Two became rabbis, one took up revolutionary politics and another drove a New York taxi. That last son was Natasha’s great-grandfather.",
      ancestors: ["dov", "khinka"],
      related: ["mikhel", "isadore", "bernard", "esther", "ruth"],
      images: [picture("mir-1877.jpg", "A horse-drawn cart crosses a bridge in front of the towers of Mir Castle")],
      caption: `Mir Castle in the years when Berel and Khinka were raising their family. ${external("https://commons.wikimedia.org/wiki/File:Mirski_zamak._Мірскі_замак_(1877).jpg","Kazimierz Pomianowski, Kłosy, 17 May 1877, via Wikimedia Commons")}.`,
      body: `
        <p>When ${person("isadore")} married ${person("esther")} in Manhattan in 1918, he gave his address as 256 East Broadway. So did the rabbi, the Jewish religious leader who performed the ceremony. The rabbi signed as Jacob Eskolsky. Look at the box for the groom’s father on the ${record("isadore","P09","marriage certificate")} and there is the name Eskolsky again.</p>
        <p>Jacob, also called Yaakov, was Isadore’s brother. The brothers’ different surnames hid the connection. Once we knew to look for Eskolsky, we could hear about their parents from Yaakov himself.</p>
        <h2>The money for eight boys</h2>
        <p>The family came from Mir, a small town southwest of Minsk in what is now Belarus. When the children were growing up, Mir lay in the Russian Empire. Minsk was the name of both a city and the province containing Mir. Isadore’s American papers say Minsk or “Mink.” The family remembers Mir, though his exact birthplace remains uncertain.</p>
        <p>In 1926 Yaakov published a book in Hebrew about the 613 commandments of Jewish tradition. In the introduction he thanked his parents, ${person("dov","Dov Ber Eskolsky")}, known as Berel, and ${person("khinka","Khinka")}. He remembered them hiring the best teachers they could find for their eight sons. Sometimes Khinka left her jewelry with a lender as security for the school fees. She could get it back when she repaid the loan.</p>
        ${figure([scan("PBOOK", "A page of Hebrew text with Yaakov’s account of his parents in the lower left column")],
          `Yaakov names his parents near the foot of the left column. The memory of his mother’s jewelry continues on the next page. ${record("khinka","PBOOK","Read the introduction and open the full book")}, pages 4–5 of the scan.`, "story-document")}
        <p>The handwriting on Isadore’s marriage certificate appears to call his mother Anna Fineman. Yaakov calls her Khinka, daughter of Moshe of Kobrin. A biography of Yaakov gives her father’s surname as Iteld. That is why the tree calls her Khinka Iteld. We still do not know why the certificate says Fineman, or whether she ever called herself Anna.</p>
        <h2>What a brother-in-law remembered</h2>
        <p>Zalman Shazar, who later became president of Israel, knew where to find the Eskolskys’ mill. Take the road toward the local count’s orchard and look for a pond. Shazar’s sister Manya married one of Berel’s sons. His account in <em>Sefer Mir</em>, a book published in 1962 to preserve memories of the town’s Jewish community, places the family mill beside that pond. He leaves us no description of who did which jobs there.</p>
        <p>Shazar remembered Berel and his father ${person("mikhel","Mikhel Shimon")} as mainstays of their <em>shtibl</em>, a small room or house where Jews gathered to pray and study. They belonged to the Slonim branch of Hasidism, a Jewish religious movement that emphasizes devotion in daily life. Slonim was the town the branch took its name from.</p>
        <p>Manya added a child’s view of education in Mir. She remembered a teacher cutting paper into little books for the pupils, and an uncle giving her a sweet for reciting a religious poem from memory. She was five.</p>
        <h2>Isadore’s brothers and the family album</h2>
        <p><strong>Aharon</strong> became a rabbi in New York. He taught a class at a Slonim synagogue, a Jewish house of worship, on Manhattan’s Lower East Side. <strong>Yaakov</strong> studied in Mir, then served Jewish communities in Scranton, Pennsylvania, and New York. His son Michel Shimon, known as Mitchel, also became a rabbi.</p>
        <p><strong>Miram</strong>, Shazar’s brother-in-law, studied alongside a future religious leader. Back in Mir he became involved with the <em>Haskalah</em>, a Jewish movement that encouraged study beyond religious texts, and with revolutionary politics. Shazar says people called Miram an anarchist, someone opposed to government rule. Facing possible imprisonment, he left for America. There he married Manya and spent 39 years teaching in Jewish schools in Massachusetts and Pennsylvania.</p>
        <p>In ${source("P11","Michael Escott’s family album")}, Miram sits beside his brother-in-law Zalman Shazar. Miram’s wife Manya stands behind them. The album includes individual portraits of several of the brothers, too.</p>
        <p>What about the others? In a family recollection posted on Kevarim in 2012, Moshe Escott described <strong>Avraham</strong> as a brother who worked as a baker and came to America around 1928 or 1929. He said that Avraham was the last of ten children to emigrate. That count comes from family memory. Yaakov himself mentioned eight sons.</p>
        <p>In captions added to the online album, Yaakov’s great-grandson Michael Escott identifies <strong>Ike</strong> and <strong>Joseph</strong> as Eskolskys who used Sokol. He places Ike in Perth Amboy, New Jersey, for a time. He also names <strong>Sophie Eskolsky Aronson</strong>. They may be more of Isadore’s siblings, but the captions alone leave their relationships open.</p>
        <p>One portrait in the album carries a question mark. Its caption gives Isadore’s birth year as 1876. Natasha’s great-grandfather was about twenty-one at his wedding in 1918 and gave 1897 on his ${record("isadore","P07","citizenship papers")}. We cannot tell if the year is wrong or the picture shows someone else.</p>
        <h2>What happened in Mir</h2>
        <p>Khinka died in Mir on 10 May 1901. Isadore was already married and living in New York when Poland and Soviet Russia went to war in 1919. In Mir, residents saw the two armies take turns controlling the area. ${external("https://www.jewishgen.org/Yizkor/mir/mire001.html","Simha Reznik remembered")} looting and <em>pogroms</em>, violent attacks on Jewish communities, as armies retreated. Attackers assaulted residents and cut off men’s beards to humiliate them.</p>
        <p>Yaakov wrote that Berel died in Minsk on 21 March 1920, during the fighting. He gave no cause of death. Neither his account nor Shazar’s tells us whether anyone attacked the mill.</p>
        <p>Two decades later Nazi Germany occupied Mir. German forces and local police killed more than a thousand Jews there in November 1941. In 1942 the occupiers forced survivors into Mir Castle, turning it into a ghetto, a place where Jews were confined under guard. Some escaped after a warning. In August the Germans and their helpers murdered those still held there. The ${external("https://encyclopedia.ushmm.org/content/en/article/mir","US Holocaust Memorial Museum’s account")} describes what happened to the town. It does not establish the fate of any particular Eskolsky relative.</p>
        <h2>A second wedding</h2>
        <p>In 1948 a Scranton newspaper announced the wedding of Isadore’s son ${person("bernard","Barney Sokol")} and Ruth Master, Natasha’s grandparents. Thirty years after the ceremony at 256 East Broadway, the two surnames were together again. The ${record("bernard","P04","wedding notice")} named M. S. Eskolsky as one of the men who would perform the ceremony and called him the groom’s cousin.</p>`,
      sources: [
        source("P11", "Zalman Shazar and Moshe Tzinowitz on the Eskolskys, translated by Michael Escott"),
        external("https://www.jewishgen.org/yizkor/Mir/mir487.html", "Manya Eskolsky’s school memories, pages 507–510"),
        record("khinka","PHEBREWBIO","Research note on the Hebrew biography naming Moshe Iteld"),
        external("https://kevarim.com/rabbi-aaron-eskolsky/","Moshe Escott’s family comment about Avraham, 16 March 2012"),
        record("isadore","P05","Isadore’s work in the 1940 New York census"),
        external("https://wwv.yadvashem.org/yv/en/exhibitions/ready2print/pdf/jews-rescue-panels.pdf#page=8","Yad Vashem on the shootings and escape in Mir")
      ]
    },
    {
      id: "montreal",
      title: "Two men called L’Espérance",
      place: "Montréal Island", date: "1685–1687",
      intro: "A merchant murdered behind a bolted door. A farmer killed by the lake. Both men were named Jean, and both appear in Natasha’s tree under the same nickname.",
      ancestors: ["jean-aubuchon-dit-lesperance", "jean-de-lalonde-dit-lesperance"],
      related: ["marguerite-sedilot", "francoise-aubuchon", "marie-barbant", "marie-madeleine-lalonde", "jean-baptiste-lalonde", "jacques-archambault-immigrant", "jean-gervaise", "joseph-a-castonguay", "philomene-brodeau"],
      images: [picture("montreal-1685.jpg", "Plan of the settlement of Ville-Marie in 1685, with the St. Lawrence River along the lower edge")],
      caption: `Montréal in 1685. The town clustered along the river at the bottom of the map. ${external("https://commons.wikimedia.org/wiki/File:Ville-Marie_(Montr%C3%A9al)_1685._(4312565588).jpg","Photograph by Philippe Du Berger")}, ${external("https://creativecommons.org/licenses/by/2.0/","CC BY 2.0")}.`,
      body: `
        <p>If you came across “Jean dit L’Espérance” twice in a family tree, you might think someone had entered the same man twice. In this case one Jean outlived the other by nearly two years.</p>
        <p>In New France, the French colony along the St. Lawrence River, a person could use a second surname. The word <em>dit</em> meant “called.” Jean Aubuchon and Jean de Lalonde both used <em>L’Espérance</em>, French for “hope.” A shared nickname alone tells us nothing about whether they were related.</p>
        <h2>The house on rue Saint-Paul</h2>
        <p>In early December 1685, neighbors noticed that ${person("jean-aubuchon-dit-lesperance","Jean Aubuchon")} had stopped coming out of his Montréal house. When word reached his wife, ${person("marguerite-sedilot")}, she sent their eldest son to check on him. He too was named Jean.</p>
        <p>On the morning of 3 December, the son found the door bolted on the inside. He got it open and found his father murdered in bed. The surviving account leaves a puzzle. How did the killer get out?</p>
        <p>The family buried Jean on 4 December. The very next day Marguerite asked the court to find whoever had killed him. On 5 March 1686 she went back with a name. Jacques Pillereau had quarreled with her husband shortly before his death. Pillereau pointed the finger back at Marguerite and her son. The court closed the case without convicting anyone.</p>
        <h2>A contract with the surgeon</h2>
        <p>Thirty years earlier Jean had put his name on an unusual agreement. At the fort of Ville-Marie, the early name for Montréal, surgeon Étienne Bouchard offered to treat whole households for a yearly fee. For 100 <em>sols</em>, equal to five French <em>livres</em> in the money of the day, he would dress wounds and provide medicine. Even a baby born halfway through the year qualified from birth.</p>
        ${figure([scan("QC-bouchard-1655","Handwritten medical agreement with the subscribers’ signatures near the bottom")],
          `The agreement of 30 March 1655. Another of Natasha’s ancestors, ${person("jean-gervaise")}, signed near the foot of this page. ${record("jean-aubuchon-dit-lesperance","QC-bouchard-1655","See both pages and the terms of care")}.`,"story-document")}
        <p>In 1660 the same surgeon’s name turned up in a much more personal matter. The governor fined Jean 600 livres and banished him for life for an affair with Bouchard’s wife, Marguerite Boissel. Despite the sentence, Jean was back in Montréal by 1662. Nothing in the murder inquiry ties that affair to his death a quarter of a century later.</p>
        <h2>Five deaths on the lakeshore</h2>
        <p>The other Jean, ${person("jean-de-lalonde-dit-lesperance","Jean de Lalonde")}, farmed at the western end of Montréal Island, in today’s Baie-D’Urfé. He was a churchwarden, a member of the local congregation who helped manage the church’s affairs. In 1685 he accompanied the bishop as the boundaries of the new parish, the district served by the church, were being set.</p>
        <p>The French were at war with the Haudenosaunee, an alliance of Indigenous nations often called the Iroquois in French and English histories. In July 1687 a French expedition ${external("https://www.biographi.ca/en/bio/blaise_des_bergeres_de_rigauville_raymond_2F.html","burned Seneca villages and destroyed crops")} south of Lake Ontario. The Seneca were one of the nations in that alliance.</p>
        <p>That autumn, Haudenosaunee fighters attacked settlements by Lake Saint-Louis. Jean was one of five men killed on 30 September. The parish recorded the burials of all five near the site chosen for the church. The entry helps us place Jean’s death in the fighting, but it does not identify the person who killed him.</p>
        <h2>Three paths to one wedding</h2>
        <p>Two of Jean de Lalonde and Marie Barbant’s children lead to Natasha. Follow ${person("jean-baptiste-lalonde","Jean-Baptiste")} down the generations and you reach the father of ${person("joseph-a-castonguay")}. Follow his sister ${person("marie-madeleine-lalonde","Marie-Madeleine")} and you reach Joseph-Alain’s mother.</p>
        <p>Jean Aubuchon’s daughter ${person("francoise-aubuchon","Françoise")} leads to ${person("philomene-brodeau")}. On 25 May 1870, in Adams, Massachusetts, Philomène married Joseph-Alain. The two Jeans’ families meet in ${record("philomene-brodeau","MCASM70","one marriage entry")}. The couple were the great-grandparents of Natasha’s grandmother Thérèse Castonguay.</p>`,
      sources: [
        external("https://troisrivieresnumerique.ca/wp-content/uploads/2025/09/BRH_BAnQ_VolXL_No11Nov1934_Extract1-3541-43.pdf#page=38","É.-Z. Massicotte’s account of Marguerite’s petitions, page 683 (French)"),
        external("https://congres2022.ihaf.qc.ca/wp-content/uploads/2022/10/IHAF_Congres_2022_resumes.pdf#page=9","Annabelle Desrochers and Camille St-Pierre on the discovery of the body (French)"),
        source("QC-aubuchon-1660","Yvon Sicotte on Aubuchon’s 1660 sentence (French)"),
        source("QC-lalonde-land","Town of Baie-D’Urfé on the five burials, page 4 of the scan (French)"),
        external("https://www.baie-durfe.qc.ca/en/municipal-life/discover-the-town/town-profile#accordion-part-1","Baie-D’Urfé on Jean’s role in the parish (English)"),
        external("https://www.sgq.qc.ca/client_file/upload/L-Ancetre/Les-premieres-annees/V01-N09.pdf#page=10","Société de généalogie de Québec on Lalonde’s death (French)")
      ]
    },
    {
      id: "burnchurch",
      title: "The eviction at Burnchurch",
      place: "County Kilkenny", date: "1850",
      intro: "The Shirleys lost their farm during Ireland’s Great Famine. When the new tenant arrived, a confrontation sent Eliza to prison in Ireland and her brother Richard to a British colony half a world away.",
      ancestors: ["eliza-shirley"],
      related: ["john-shirley-burnchurch", "mary-rice-newlands", "james-shirley", "william"],
      images: [scan("MSHEPHOTO","Eliza Shirley in a dark dress with a brooch"), scan("MSHJPHOTO","James Shirley, Eliza’s husband, in a suit and tie")],
      caption: `Eliza Shirley and her husband James. The ${source("MSHEPHOTO","Shirley Association")} identifies both portraits. The dates are unknown.`,
      body: `
        <p>On 29 April 1850, Richard Holohan arrived at a farm in Burnchurch, County Kilkenny, with tools, grain and animal feed. A crowd threatened him. He loaded everything back onto his cart to go home. As he tried to leave, people tore things off the cart, smashed some and burned others. Holohan and his companions escaped unhurt.</p>
        <p>Among the crowd were ${person("eliza-shirley")}, Natasha’s three-times-great-grandmother, and her brother Richard. The 46 acres Holohan had come to farm had been their family’s home. Like the Shirleys, Holohan would have to pay rent to the man who owned it.</p>
        <h2>What could a father leave his children?</h2>
        <p>In his 1844 will, ${person("john-shirley-burnchurch","John Shirley")} left the Burnchurch farm to his son Henry, Eliza and Richard’s brother. What Henry inherited was his father’s place as a tenant. The land still belonged to W. L. Flood. With Flood’s permission, Henry rented a house he had built on the farm to Richard.</p>
        <p>That division between ownership and the work of farming had deep roots in English colonial rule in Ireland. In the 1650s, after Oliver Cromwell’s armies conquered much of Ireland, English officials surveyed land they had confiscated from Irish Catholic owners. They used it to pay soldiers and investors who had financed the war. These and later seizures concentrated land in the hands of a largely Protestant minority in a mostly Catholic country.</p>
        <p>In 1801 Ireland became part of the United Kingdom, with a single Parliament in London. In 1845 a disease called blight began destroying the potato crops that millions depended on for food. Two years into the Great Famine, Parliament shifted much of the cost of feeding hungry people onto local taxpayers. Landlords owed the entire tax on the smallest farms. Many evicted those tenants and combined their plots into larger farms.</p>
        <p>Across Ireland, landlords evicted an estimated 100,000 families during the Famine. The Shirleys’ 46 acres put them well above the smallest farmers. When Henry wrote to the <em>Kilkenny Journal</em> in May 1850 to explain how he lost the farm, he began with a promise from the landlord’s agent.</p>
        <h2>Who paid for the drains and fences?</h2>
        <p>A tenant could take his tools away. A new house, drains and fences stayed with the farm, and the tenant could lose the value of all three. In October 1849, just as the Shirleys were losing their tenancy, farmers and two priests in nearby Callan formed the Tenant Protection Society to press landlords for lower rents.</p>
        <p>Henry said Flood’s agent had promised to count the cost of improvements against the rent and asked him to draw up a bill. Henry valued the work at £155. With the £36 he had paid, that came to £191 against a claim of just under £170. By his reckoning, he had more than covered the rent. Instead, he wrote, “my whole property was put under seizure” until he accepted the landlord’s terms.</p>
        <p>Then Henry learned what Holohan would pay. According to the <em>Kilkenny Journal</em>, Flood had agreed to rent him the farm for about a quarter less per acre. Henry asked to stay at that price. He was told the deal was already made.</p>
        <aside class="story-note"><h2>What the family remembered</h2>
          <p>John was Protestant when he married ${person("mary-rice-newlands")}, a Catholic. Family tradition says John and his sons later became Catholics. Some descendants believed the conversions cost them the farm. The newspaper and Henry’s letter describe a rent dispute. We don’t know whether religion influenced Flood’s decision. ${record("eliza-shirley","MSHEVICT","C. Ashton Shirley’s account")} gives the family tradition on page 80 and Henry’s own figures on page 82.</p></aside>
        <h2>One sentence, two destinations</h2>
        <p>Henry never stood trial. The judge said there was no evidence that he took part in the confrontation. A Kilkenny jury convicted Eliza of <em>unlawful assembly</em>, in this case joining the crowd that drove Holohan away. The records don’t say what she personally did. Richard’s record also mentions damage to property.</p>
        <p>In July 1850 the judge sentenced seven people, including Eliza and Richard, to ten years of <em>transportation</em>. Under this system Britain sent people convicted of crimes overseas to serve their sentences in its colonies, often forcing them to work.</p>
        <p>The four women, including Eliza, had their sentences reduced to two years in prison in Ireland. In December 1851 Richard wrote from Spike Island prison in Cork Harbour to ask for the same treatment. His wife and children, he wrote, were suffering for what he had done.</p>
        <p>On 14 August 1852 the ship <em>Lord Dalhousie</em> brought Richard to Hobart in the British colony of Van Diemen’s Land, now Tasmania, Australia. He soon received a <em>ticket of leave</em>, permission to work for wages under supervision. In 1855 he received a conditional pardon, which freed him from the rest of his sentence with some restrictions.</p>
        <p>By 1860 Richard ran a grocery in Hobart. Above the shop window, in letters large enough to read from across the street, was the name of the county he had left behind.</p>
        <p>You can see the sign in this ${source("MSHRHOB","photograph of Kilkenny House")}. A later owner was told the man in the doorway was Richard. The date and identification are uncertain.</p>
        <h2>Across two oceans</h2>
        <p>In 1855, the year of Richard’s pardon, Eliza married ${person("james-shirley")} in Burnchurch. They were first cousins. Their fathers, John and Thomas, were brothers. That explains the curious repetition in their son William’s ${record("william","MSHW64","birth register")}. His mother was Eliza Shirley, formerly Shirley.</p>
        <p>Two of their children, Jennie and Henry Patrick, went to Hobart. Each married one of their uncle Richard’s children.</p>
        <p>Their brother ${person("william","William")} took another route. He settled in Brooklyn, where he packed dry goods such as cloth and clothing for a living. William’s son John was the father of Robert Shirley, Natasha’s maternal grandfather.</p>`,
      sources: [
        record("eliza-shirley","MSHEVICT","The eviction, Henry’s letter and the judge’s account, Old Kilkenny Review, pages 80–87"),
        source("MSHBURN","John Shirley’s will and the family lease"),
        external("https://dh.tcd.ie/past-projects/the-down-survey/","Trinity College Dublin on the survey of confiscated Irish land"),
        external("https://www.nli.ie/1916/exhibition/en/content/outlineirishhistory/","National Library of Ireland on colonization, landownership and the Union"),
        external("https://www.ucc.ie/en/media/projectsandcentres/irishrevolution/documents/U1.ASHORTHISTORYOFTHEFAMINE.pdf#page=6","University College Cork on the Great Famine and evictions"),
        external("https://kilkennyarchaeologicalsociety.ie/wp-content/uploads/2022/01/OKR1980-49-Margaret-M-Phelan-Fr-Thomas-OShea-and-the-Callan-Tenant-Protection-Society.pdf#page=2","Margaret Phelan on the Callan Tenant Protection Society"),
        source("MSHRHOB","Richard’s conviction, voyage, pardon and death notice in Hobart"),
        external("https://libraries.tas.gov.au/family-history/convicts-in-van-diemens-land-now-tasmania/convict-life/convict-abbreviations/some-definitions/","Libraries Tasmania on tickets of leave and conditional pardons"),
        record("eliza-shirley","MSHCIV55","Eliza and James’s marriage register, 1855"),
        source("M16","The Shirley Association on the children in Brooklyn and Hobart")
      ]
    },
    {
      id: "isadore",
      title: "Two passengers in Isadore’s cab",
      place: "New York to Westchester", date: "1929",
      intro: "Someone struck Isadore Sokol on the back of the head as he drove his taxi. Before he went to the hospital, he helped a police officer chase down a crowded streetcar.",
      ancestors: ["isadore"],
      related: ["esther", "bernard"],
      images: [scan("PCABTIMES","Two Held For Holdup, a front-page report of the attack on Isadore Sokol and the arrests on a streetcar")],
      caption: `The next morning’s front page in Mamaroneck, New York. ${source("PCABTIMES","The Daily Times, 4 November 1929")}, via Newspapers.com.`,
      body: `
        <p>On Sunday evening, 3 November 1929, two men hailed a cab at 25th Street and Eighth Avenue in Manhattan. They wanted to go to White Plains, a city north of New York City. By the time they reached Mount Vernon, just across the city line, their driver had grown uneasy. The two men had hardly spoken.</p>
        <p>The next morning, the <em>Yonkers Statesman</em> devoted the ${record("isadore","PCABSTATESMAN","first column of page 18")} to the driver’s account of that ride. His name was ${person("isadore")}. What he told the passengers later that night helps us connect him to Natasha’s family.</p>
        <h2>A stop to ask directions</h2>
        <p>Isadore pulled over to ask a police officer the way to White Plains. He also asked the officer to come look at his passengers. He doubted they could pay for the trip. The men said they had the money. The officer saw nothing wrong, and Isadore drove on.</p>
        <p>On White Plains Post Road, near Bronxville, Isadore heard someone move behind him. A blow landed on the back of his head. Dazed, he managed to brake and stop the cab. The <em>Statesman</em> described the weapon as a piece of iron pipe. Police searched for it that night without success.</p>
        <p>Both passengers got out. One pointed what looked like a gun at him. Isadore raised his hands, stepped out and pleaded with them to spare him. He had a wife and four small children, he told them. They could take the few dollars in his pockets. He had already handed in the day’s fares, the money he had collected from passengers.</p>
        <p>According to the <em>Statesman</em>, the men ran off without even searching his pockets. Two shorter reports say they took his money. Once the men were gone, Isadore drove on until he found the Eastchester police station.</p>
        <h2>The streetcar they let go</h2>
        <p>Isadore had a cut on the back of his head. He insisted on going back to the scene with Officer Malachi Feeney. They flagged down a passing trolley, an electric streetcar that ran on rails. Its driver hadn’t seen anyone matching Isadore’s description. The trolley went on toward Mount Vernon.</p>
        <p>Then a trolley came the other way. Its driver had seen two men get aboard the very car they’d just let go.</p>
        <p>Feeney and Isadore caught up with it on East Lincoln Avenue. Feeney stepped aboard with his gun drawn, Isadore right behind him. “There they are,” Isadore called out, according to the <em>Statesman</em>. The two men were sitting together halfway down the car.</p>
        <p>Feeney arrested them. What looked like a pistol turned out to be a cigarette case. After Isadore gave his account, another officer took him to Lawrence Hospital to have the cut treated.</p>
        <h2>The four children at home</h2>
        <p>That plea beside the cab gives us our best clue to the driver’s identity. Six months earlier, when Natasha’s great-grandfather applied for US citizenship, he described himself as a <em>chauffeur</em>, a paid driver. He named his wife, ${person("esther")}, and listed four children living with them.</p>
        ${figure([scan("P07","Isadore Sokol’s 1929 citizenship application listing his wife Esther and four children on the right-hand page")],
          `The family as Isadore listed them in May 1929. The last line reads “All reside with me.” ${record("isadore","P07","Open the full citizenship application")}.`, "story-petition")}
        <p>The name, work and family all fit. One detail is still open. The <em>Statesman</em> gives the driver’s address as 1102 Simpson Street in the Bronx. In May the family lived at 98 Hopkins Street in Brooklyn. We have no record yet connecting them to Simpson Street.</p>
        <p>Eleven years later, the ${record("isadore","P05","1940 census")}, a government count of the population, found Isadore driving a cab in Manhattan. He reported working 84 hours the week before. Aaron, ${person("bernard","Bernard")}, Anita and Lillian were all still living with him and Esther. Bernard was Natasha’s grandfather.</p>`,
      sources: [
        record("isadore","PCABSTATESMAN","Yonkers Statesman, 4 November 1929, page 18, far left column"),
        record("isadore","PCABTIMES","The Daily Times, 4 November 1929, front page"),
        record("isadore","PCABARGUS","Mount Vernon Argus, 4 November 1929, page 4"),
        record("isadore","P07","Isadore’s citizenship application, 1 May 1929"),
        record("isadore","P05","The Sokol household in Manhattan, 1940")
      ]
    }
  ];

  function meta(story) {
    const side = byPerson.get(story.ancestors[0]).side;
    return `<div class="story-meta ${side}">${story.date}<span>·</span>${story.place}</div>`;
  }

  function index() {
    return `<h1 id="storiesTitle" tabindex="-1">Family stories</h1>
      <div class="story-grid">${collection.map(story => `
        <a class="story-card" href="${url(story)}" data-story="${story.id}">
          <div class="story-cover">${story.images.map(img => `<img src="${img.src}" alt="">`).join("")}</div>
          <div class="story-blurb">
            ${meta(story)}
            <h2>${story.title}</h2>
            <p>${story.intro}</p>
            <span class="story-read">Read story ${icon("arrow")}</span>
          </div>
        </a>`).join("")}</div>`;
  }

  // Use every appearance in the tree. Two ancestors who share a child share a path here.
  function lineage(story) {
    const paths = new Map();
    for (const node of catalog) {
      if (!story.ancestors.includes(node.person?.id)) continue;
      if (!paths.has(node.parent)) paths.set(node.parent, []);
      paths.get(node.parent).push(node.person.id);
    }
    const lines = [...paths].map(([child, ancestors]) => {
      const links = [ancestors.map(id => person(id)).join(" and ")];
      for (let node = child; node; node = node.parent) links.push(person(node.person.id));
      return `<p>${links.join(' <span aria-hidden="true">→</span> ')}</p>`;
    });
    return `<details class="story-lineage"><summary>${icon("tree")}How Natasha is related ${icon("down")}</summary>
      <div>Each arrow leads from a parent to a child. Select a name to see their records.</div>
      ${lines.join("")}</details>`;
  }

  function article(story) {
    const next = collection[collection.indexOf(story) + 1];
    return `<article class="story-article" data-story="${story.id}">
      <a class="story-back" href="#stories">← All stories</a>
      <header class="story-header">
        <div>${meta(story)}<h1 id="storiesTitle" tabindex="-1">${story.title}</h1>
          <p>${story.intro}</p></div>
        ${figure(story.images, story.caption)}
      </header>
      <div class="story-content">
        ${lineage(story)}
        ${story.body}
        <section class="story-sources"><h2>Records &amp; further reading</h2>
          <ul>${story.sources.map(link => `<li>${link}</li>`).join("")}</ul>
        </section>
        <nav class="story-end" aria-label="Story navigation">
          <a href="#stories">← All stories</a>
          ${next ? `<a href="${url(next)}"><small>Next story</small>${next.title} →</a>` : ""}
        </nav>
      </div></article>`;
  }

  function render(id) {
    const story = collection.find(entry => entry.id === id);
    document.title = (story?.title || "Family stories") + " · Sokol Archive";
    view.innerHTML = story ? article(story) : index();
    const saved = history.state?.reading;
    const link = saved?.hash === location.hash && view.querySelectorAll("a")[saved.index];
    if (!link) {
      window.scrollTo(0, 0);
      $("storiesTitle").focus({ preventScroll: true });
      return;
    }
    if (saved.expanded) view.querySelector(".story-lineage").open = true;
    link.focus({ preventScroll: true });
    // A tall record or portrait above the link can shift it while loading.
    Promise.allSettled([...view.querySelectorAll("img")].map(img => img.decode())).then(() => {
      if (link.isConnected) window.scrollBy(0, link.getBoundingClientRect().top - saved.top);
    });
  }

  view.addEventListener("click", event => {
    const image = event.target.closest(".story-zoom")?.querySelector("img");
    if (image) return openImage(image.src, image.alt, image);
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    // Store the reading position on this history entry only, for Back and Forward.
    history.replaceState({ reading: {
      hash: location.hash, index: [...view.querySelectorAll("a")].indexOf(link),
      top: link.getBoundingClientRect().top, expanded: !!view.querySelector(".story-lineage[open]")
    } }, "");
  });

  function forPerson(id) {
    const matches = collection.filter(s => s.ancestors.includes(id) || s.related.includes(id));
    if (!matches.length) return "";
    return `<div class="family-group"><span>Stories</span>${matches.map(story =>
      `<a class="family-link" href="${url(story)}">${icon("book")} ${story.title}</a>`).join("")}</div>`;
  }

  return { render, forPerson };
})();
