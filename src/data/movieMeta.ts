export interface MovieMeta {
  tagline: string;
  summary: string;
  youtubeId?: string;
}

export const MOVIE_META: Record<string, MovieMeta> = {
  "dune": {
    "tagline": "Film by Denis Villeneuve",
    "summary": "Dune is a 2021 American epic space opera film co-produced and directed by Denis Villeneuve, who co-wrote the screenplay with Jon Spaihts and Eric Roth. It is the first of a two-part adaptation of the 1965 novel by Frank Herbert and the first installment in Villeneuve's Dune film trilogy.",
    "youtubeId": "nXTWqvrumsQ"
  },
  "dark": {
    "tagline": "2017 German science-fiction television series",
    "summary": "Dark is a German science-fiction mystery thriller television series created by Baran bo Odar and Jantje Friese. It ran for three seasons from 2017 to 2020.",
    "youtubeId": "rrwycJ08PSA"
  },
  "black-mirror": {
    "tagline": "British anthology television series",
    "summary": "Black Mirror is a British anthology television series created by Charlie Brooker. Most episodes are speculative fiction, set in near-future dystopias containing sci-fi technology.",
    "youtubeId": "jROLrhhwojo"
  },
  "stranger-things": {
    "tagline": "American television series (2016–2025)",
    "summary": "Stranger Things is an American television series created by the Duffer Brothers for Netflix. Produced by Monkey Massacre Productions and 21 Laps Entertainment, the first season was released on Netflix on July 15, 2016.",
    "youtubeId": "y60wDT_Os5g"
  },
  "godzilla-kong": {
    "tagline": "2021 American film by Adam Wingard",
    "summary": "Godzilla vs. Kong is a 2021 American monster film directed by Adam Wingard.",
    "youtubeId": "odM92ap8_G0"
  },
  "it-ends-with-us": {
    "tagline": "2024 film by Justin Baldoni",
    "summary": "It Ends with Us is a 2024 American romantic drama film directed by Justin Baldoni and written by Christy Hall, based on the 2016 novel by Colleen Hoover. The film stars Blake Lively alongside Baldoni, Brandon Sklenar, Jenny Slate, and Hasan Minhaj.",
    "youtubeId": "auos9d_Scu0"
  },
  "verity": {
    "tagline": "2018 psychological thriller novel by Colleen Hoover",
    "summary": "Verity is a 2018 psychological romantic thriller novel by American author Colleen Hoover. The narrative follows Lowen Ashleigh, a writer who is hired to complete a bestselling book series after an accident leaves its original author, Verity Crawford, unable to do so."
  },
  "fault-in-our-stars": {
    "tagline": "2014 romantic drama film",
    "summary": "The Fault in Our Stars is a 2014 American romantic drama film directed by Josh Boone from a screenplay by Scott Neustadter and Michael H. Weber, based on the 2012 novel of the same name by John Green.",
    "youtubeId": "9ItBvH5J6XM"
  },
  "five-feet-apart": {
    "tagline": "2019 film by Justin Baldoni",
    "summary": "Five Feet Apart is a 2019 American coming-of-age romantic drama film directed by Justin Baldoni and written by Mikki Daughtry and Tobias Iaconis. The film was inspired by Claire Wineland, who had cystic fibrosis.",
    "youtubeId": "XtgcZTXlkuo"
  },
  "eternal-sunshine": {
    "tagline": "2004 film by Michel Gondry",
    "summary": "Eternal Sunshine of the Spotless Mind is a 2004 American science fiction romantic drama film directed by Michel Gondry and written by Charlie Kaufman from a story by Gondry, Kaufman, and Pierre Bismuth. It stars Jim Carrey and Kate Winslet as a couple who undergo memory erasure after they break up.",
    "youtubeId": "yLWqQngq_VE"
  },
  "500-days-summer": {
    "tagline": "2009 film by Marc Webb",
    "summary": "(500) Days of Summer is a 2009 American comedy-drama film directed by Marc Webb, written by Scott Neustadter and Michael H. Weber, and produced by Mark Waters.",
    "youtubeId": "PsD0NpFSADM"
  },
  "la-la-land": {
    "tagline": "2016 film by Damien Chazelle",
    "summary": "La La Land is a 2016 American musical romantic comedy drama film written and directed by Damien Chazelle. It stars Ryan Gosling and Emma Stone as a struggling jazz pianist and an aspiring actress who meet and fall in love while pursuing their dreams in Los Angeles.",
    "youtubeId": "0pdqf4P9MB8"
  },
  "dev-d": {
    "tagline": "2009 Indian film by Anurag Kashyap",
    "summary": "Dev.D is a 2009 Indian Hindi-language romantic drama film written and directed by Anurag Kashyap. It is a modern-day adaptation of Sarat Chandra Chattopadhyay's 1917 Bengali novel, Devdas.",
    "youtubeId": "ATZB8mwU3M0"
  },
  "tumbbad": {
    "tagline": "2018 Indian horror film by Rahi Anil Barve",
    "summary": "Tumbbad is a 2018 Indian Hindi-language folk horror film directed by Rahi Anil Barve and Anand Gandhi, and written by Mitesh Shah, Adesh Prasad, Barve, and Anand Gandhi. It stars Sohum Shah in the lead role as Vinayak Rao, and follows the story of his search for a hidden 20th century treasure in the Indian village of Tumbbad, Maharashtra.",
    "youtubeId": "Vz21G8V7wzg"
  },
  "karwaan": {
    "tagline": "2018 Indian film by Akash Khurana",
    "summary": "Karwaan is a 2018 Indian Hindi-language road comedy-drama film written by Bejoy Nambiar and directed by debutant Akarsh Khurana. The film stars Dulquer Salmaan, Irrfan Khan and Mithila Palkar in lead roles.",
    "youtubeId": "PiUoktRlC1k"
  },
  "raazi": {
    "tagline": "2018 Indian film by Meghna Gulzar",
    "summary": "Raazi (transl. Agreement/Secretive) is a 2018 Indian Hindi-language spy thriller film directed by Meghna Gulzar and produced by Vineet Jain, Karan Johar, Hiroo Yash Johar and Apoorva Mehta under the banners of Junglee Pictures and Dharma Productions. It stars Alia Bhatt, alongside Vicky Kaushal, Rajit Kapur, Shishir Sharma, and Jaideep Ahlawat.",
    "youtubeId": "YmSjXoZ6k-Q"
  },
  "bhansali-trio": {
    "tagline": "2018 Indian film by Sanjay Leela Bhansali",
    "summary": "Padmaavat is a 2018 Indian Hindi-language epic historical drama film directed by Sanjay Leela Bhansali. Based on the epic poem of the same name by Malik Muhammad Jayasi, it stars Deepika Padukone as Rani Padmavati, a Sinhalese-born Rajput queen known for her beauty, wife of Maharawal Ratan Singh, played by Shahid Kapoor.",
    "youtubeId": "X_5_BLt76c0"
  },
  "vivah": {
    "tagline": "2006 film by Sooraj R. Barjatya",
    "summary": "Vivah is a 2006 Indian Hindi-language romantic drama film written and directed by Sooraj R. Barjatya.",
    "youtubeId": "mQUMjOakMys"
  },
  "himym-b99": {
    "tagline": "American sitcom (2005–2014)",
    "summary": "How I Met Your Mother is an American sitcom created by Craig Thomas and Carter Bays for CBS. The series, which aired from September 19, 2005, to March 31, 2014, follows main character Ted Mosby and his group of friends in New York City's Manhattan.",
    "youtubeId": "aOwXKbXCVg4"
  },
  "40-year-old-virgin": {
    "tagline": "2005 film directed by Judd Apatow",
    "summary": "The 40-Year-Old Virgin is a 2005 American romantic sex comedy film directed by Judd Apatow, who produced the film with Clayton Townsend and Shauna Robertson. It features Steve Carell as the titular 40-year-old virgin Andy, an employee at an electronics store.",
    "youtubeId": "VXkU_MMSTfY"
  },
  "the-notebook": {
    "tagline": "2004 American romantic drama film by Nick Cassavetes",
    "summary": "The Notebook is a 2004 American romantic drama film directed by Nick Cassavetes, from a screenplay by Jeremy Leven and Jan Sardi, and based on the 1996 novel by Nicholas Sparks. The film stars Ryan Gosling and Rachel McAdams as a young couple who fall in love in the 1940s.",
    "youtubeId": "BjJcYdEOgyc"
  },
  "before-sunrise": {
    "tagline": "1995 romantic drama film by Richard Linklater",
    "summary": "Before Sunrise is a 1995 romantic drama film directed by Richard Linklater and co-written by Linklater and Kim Krizan, and is the first installment in the Before trilogy. In the film, Jesse (Ethan Hawke) and Céline (Julie Delpy) meet on a train and disembark in Vienna to spend the night together. Inspired by personal experiences, Linklater collaborated with Krizan, who previously appeared in his films Slacker (1990) and Dazed and Confused (1993), to develop the film's screenplay.",
    "youtubeId": "9v6X-DytjTM"
  },
  "blue-valentine": {
    "tagline": "2010 American romantic drama film by Derek Cianfrance",
    "summary": "Blue Valentine is a 2010 American romantic drama film directed by Derek Cianfrance and co-written by Cianfrance, Joey Curtis, and Cami Delavigne. Starring Ryan Gosling and Michelle Williams, the film follows the dysfunctional relationship between Dean (Gosling) and Cindy (Williams) as they struggle to raise their daughter, juxtaposing the beginnings of their romance with the eventual decline of their marriage several years later. Blue Valentine premiered at the Sundance Film Festival on January 24, 2010, where it was nominated for the Grand Jury Prize, and was screened in the Un Certain Regard section at the Cannes Film Festival on May 18, 2010.",
    "youtubeId": "j_KH8kejPXg"
  },
  "ruposh": {
    "tagline": "2022 Pakistani Telefilm",
    "summary": "Ruposh (Urdu: روپوش) is a 2022 Pakistani romantic telefilm produced by Abdullah Kadwani and Asad Qureshi under their production house of 7th Sky Entertainment. It was written by Nooran Makhdoom and directed by Ali Faizan, starring Haroon Kadwani in lead role opposite Kinza Hashmi.",
    "youtubeId": "ZN2OmChtHJM"
  },
  "bhaag-milkha-bhaag": {
    "tagline": "2013 Indian film by Rakeysh Omprakash Mehra",
    "summary": "Bhaag Milkha Bhaag (transl. Run, Milkha, Run) is a 2013 Indian Hindi-language biographical sports drama film directed by Rakeysh Omprakash Mehra, written by lyricist Prasoon Joshi, and produced by Viacom 18 Motion Pictures in association with Rajiv Tandon and editor P.S. Bharathi under the ROMP Pictures banner.",
    "youtubeId": "MSyeNdtvSpI"
  },
  "om-shanti-om": {
    "tagline": "2007 Indian film by Farah Khan",
    "summary": "Om Shanti Om (transl. and released internationally as Peace Be With You) is a 2007 Indian Hindi-language romantic fantasy film written and directed by Farah Khan, co-written by Mayur Puri and Mushtaq Shiekh, and produced by Gauri Khan under Red Chillies Entertainment.",
    "youtubeId": "8XJ24iW8_aQ"
  },
  "120-bahadur": {
    "tagline": "2025 Indian film by Razneesh Ghai",
    "summary": "120 Bahadur (transl. 120 Bravehearts) is a 2025 Indian Hindi-language historical war film directed by Razneesh ‘Razy’ Ghai and produced by Excel Entertainment and Trigger Happy Studios. The film stars Farhan Akhtar as Major Shaitan Singh and Raashii Khanna in a Special appearance as Shugan Kanwar, the wife of Shaitan Singh.",
    "youtubeId": "r4HusFmN4uw"
  },
  "paan-singh-tomar": {
    "tagline": "2010 Indian film directed by Tigmanshu Dhulia",
    "summary": "Paan Singh Tomar is a 2010 Indian Hindi-language biographical film about Paan Singh Tomar, a soldier in the Indian Army and seven-time national steeplechase champion, who later became an armed dacoit against the corrupt system. The film is directed by Tigmanshu Dhulia and produced by UTV Motion Pictures.",
    "youtubeId": "enwaoPOO0Ik"
  },
  "lunchbox": {
    "tagline": "2013 Indian film by Ritesh Batra",
    "summary": "The Lunchbox is a 2013 slice of life drama film written and directed by Ritesh Batra. Produced by Guneet Monga, Anurag Kashyap and Arun Rangachari, The Lunchbox is an international co-production of studios in India, the US, Germany and France.",
    "youtubeId": "IJ_LK_ohqM4"
  },
  "shahid-mixup": {
    "tagline": "2012 Indian film by Hansal Mehta",
    "summary": "Shahid is a 2012 Indian Hindi-language biographical drama film directed by Hansal Mehta, written by Sameer Gautam Singh and jointly produced by Anurag Kashyap and Sunil Bohra in association with Ronnie Screwvala and Siddharth Roy Kapur under the UTV Spotboy banner. Based on the life of lawyer and human rights activist Shahid Azmi, who was assassinated in 2010, the film stars Rajkummar Rao as Azmi; Mohammed Zeeshan Ayyub, Prabhleen Sandhu and Baljinder Kaur appear in supporting roles. Mehta took a break after some of his films were box-office failures.",
    "youtubeId": "W5vH0s1bN8Q"
  },
  "mulk": {
    "tagline": "2018 Indian film directed by Anubhav Sinha",
    "summary": "Mulk (Hindi pronunciation: [mʊlk]; transl. Country) is a 2018 Indian Hindi-language legal drama film written, produced and directed by Anubhav Sinha. The film is set against the backdrop of a Muslim family and was distributed by Zee Studios.",
    "youtubeId": "W46n8aJ7a30"
  },
  "udaan": {
    "tagline": "2010 Indian film by Vikramaditya Motwane",
    "summary": "Udaan (transl. Flight) is a 2010 Indian Hindi-language coming-of-age drama film directed by Vikramaditya Motwane in his directorial debut.",
    "youtubeId": "8GL6mJ65bqw"
  },
  "a-wednesday": {
    "tagline": "2008 Indian film by Neeraj Pandey",
    "summary": "A Wednesday! is a 2008 Indian Hindi-language thriller film written and directed by Neeraj Pandey and produced by Ronnie Screwvala, Anjum Rizvi and Shital Bhatia under UTV Motion Pictures and Friday Filmworks. The film stars Naseeruddin Shah and Anupam Kher in the lead roles.",
    "youtubeId": "9kIY1RJCbhU"
  },
  "znmd": {
    "tagline": "2011 Indian film by Zoya Akhtar",
    "summary": "Zindagi Na Milegi Dobara (transl. You Won't Get Your Life Twice), popularly known by its initialism ZNMD, is a 2011 Indian Hindi-language road comedy drama film directed by Zoya Akhtar and produced by Farhan Akhtar and Ritesh Sidhwani under Excel Entertainment. The film stars Hrithik Roshan, Abhay Deol, Farhan Akhtar, Katrina Kaif, and Kalki Koechlin.",
    "youtubeId": "FJse53zgyvQ"
  },
  "baby": {
    "tagline": "2015 film directed by Neeraj Pandey",
    "summary": "Baby is a 2015 Indian Hindi-language spy action thriller film written and directed by Neeraj Pandey. It is the first installment of Baby franchise and stars Akshay Kumar, Danny Denzongpa, Rana Daggubati, Taapsee Pannu, Kay Kay Menon, Anupam Kher, and Sushant Singh.",
    "youtubeId": "-Yu_2nyOP5o"
  },
  "delhi-belly": {
    "tagline": "2011 Indian film by Abhinay Deo",
    "summary": "Delhi Belly is a 2011 Indian action comedy film written by Akshat Verma and directed by Abhinay Deo. It stars Imran Khan, Kunaal Roy Kapur, Vir Das, Poorna Jagannathan and Shenaz Treasurywala.",
    "youtubeId": "5XmP_e4gP2E"
  },
  "gangs-wasseypur": {
    "tagline": "2012 Indian film by Anurag Kashyap",
    "summary": "Gangs of Wasseypur is a 2012 Indian Hindi-language epic crime film directed by Anurag Kashyap, and written by Kashyap and Zeishan Quadri. It precedes Part 2 as the first of the two-part film, centred on the coal mafia of Dhanbad, and the underlying power struggles, politics and vengeance between three crime families from 1941 to the mid-1990s.",
    "youtubeId": "j_ExwzOkWis"
  },
  "andhadhun": {
    "tagline": "2018 Indian film by Sriram Raghavan",
    "summary": "Andhadhun (pronounced [əndʱaːdʱʊn] transl. Indiscriminate, blind, reckless, or without thinking) is a 2018 Indian Hindi-language black comedy crime thriller film co-written and directed by Sriram Raghavan. It stars Tabu, Ayushmann Khurrana, Radhika Apte and Anil Dhawan.",
    "youtubeId": "2iixhHimwBY"
  },
  "gulaal": {
    "tagline": "2009 Indian film",
    "summary": "Gulaal (gulal, Crimson) is a 2009 Indian Hindi-language political drama film written and directed by Anurag Kashyap, starring Raj Singh Chaudhary, Kay Kay Menon, Abhimanyu Singh, Deepak Dobriyal, Ayesha Mohan, Jesse Randhawa, Piyush Mishra and Aditya Srivastava. It explores themes such as pursuit of power, quest for legitimacy, perceived injustices and hypocrisy of the powerful.",
    "youtubeId": "PJaQY2e23K4"
  },
  "karthik-calling-karthik": {
    "tagline": "2010 Indian film by Vijay Lalwani",
    "summary": "Karthik Calling Karthik is a 2010 Indian Hindi-language psychological thriller film written and directed by Vijay Lalwani and produced by Farhan Akhtar and Ritesh Sidhwani under the banner of Excel Entertainment. The film stars Akhtar and Deepika Padukone, with Ram Kapoor, Shefali Shah, Vivan Bhatena, and Vipin Sharma in supporting roles.",
    "youtubeId": "3aq_K9NBC8M"
  },
  "dil-dhadakne-do": {
    "tagline": "2015 Indian film by Zoya Akhtar",
    "summary": "Dil Dhadakne Do (transl. 'Let the heart beat') is a 2015 Indian Hindi-language family comedy drama film directed by Zoya Akhtar and produced by Ritesh Sidhwani and Farhan Akhtar under the Excel Entertainment banner. The film stars Anil Kapoor, Shefali Shah, Priyanka Chopra, Ranveer Singh, Anushka Sharma and Farhan Akhtar with a voice-over narration by Aamir Khan.",
    "youtubeId": "n5lfc3Y6_B4"
  },
  "kerala-kashmir": {
    "tagline": "2023 Indian Hindi language film",
    "summary": "The Kerala Story is a 2023 Indian Hindi-language drama film directed by Sudipto Sen and produced by Vipul Amrutlal Shah. It stars Adah Sharma, Siddhi Idnani, Yogita Bihani and Sonia Balani.",
    "youtubeId": "cZqj9Uq83k8"
  },
  "mirzapur": {
    "tagline": "Indian television series",
    "summary": "Mirzapur is an Indian action gangster drama streaming television series created for Amazon Prime Video, by Karan Anshuman, who wrote the script along with Puneet Krishna and Vineet Krishna. Anshuman directed the first season of the series, along with Gurmeet Singh and Mihir Desai, the latter of whom directed the second season and third season along with Anand Iyer.",
    "youtubeId": "ZNeGF-PvRHY"
  },
  "bridgerton": {
    "tagline": "American romance television series",
    "summary": "Bridgerton is an American alternative history, Regency romance television series created by Chris Van Dusen for Netflix. Based on the book series of the same title by Julia Quinn, it is Shondaland's first scripted show for Netflix.",
    "youtubeId": "gpv7aybdvkA"
  },
  "breaking-bad": {
    "tagline": "American crime drama TV series (2008–2013)",
    "summary": "Breaking Bad is an American neo-Western crime drama television series created by Vince Gilligan for AMC. Set and filmed in Albuquerque, New Mexico, the series follows Walter White (Bryan Cranston), an overqualified high school chemistry teacher who, after being diagnosed with stage-three lung cancer, begins producing and selling methamphetamine with former student Jesse Pinkman (Aaron Paul) to secure his family's financial future.",
    "youtubeId": "HhesaQXLuRY"
  },
  "better-call-saul": {
    "tagline": "American legal crime drama television series (2015–2022)",
    "summary": "Better Call Saul is an American neo-noir legal crime drama television series created by Vince Gilligan and Peter Gould for AMC. Part of the Breaking Bad franchise, it is a spin-off of Gilligan's previous series, Breaking Bad (2008–2013), to which it serves primarily as a prequel, with some scenes taking place during and after the events of Breaking Bad.",
    "youtubeId": "9q4qzCVWGW0"
  },
  "game-of-thrones": {
    "tagline": "American fantasy drama TV series (2011–2019)",
    "summary": "Game of Thrones is an American fantasy drama television series created by David Benioff and D. B.",
    "youtubeId": "gcTkNV5Vg1E"
  },
  "tvd-originals": {
    "tagline": "2009 American television series",
    "summary": "The Vampire Diaries is an American supernatural teen drama television series developed by Kevin Williamson and Julie Plec, based on The Vampire Diaries novel series written by L. J.",
    "youtubeId": "Bqqw5JRz_vg"
  },
  "pataal-lok": {
    "tagline": "Indian television series",
    "summary": "Paatal Lok (transl. Netherworld) is an Indian neo-noir crime thriller television series on Amazon Prime Video, created by Sudip Sharma, who wrote the script along with Sagar Haveli, Hardik Mehta and Gunjit Chopra, and directed by Avinash Arun and Prosit Roy. The series was produced under the banner Clean Slate Filmz, and stars Jaideep Ahlawat, Gul Panag, Neeraj Kabi, Swastika Mukherjee, Ishwak Singh, Abhishek Banerjee, Niharika Lyra Dutt, and Richa Chaturvedi.",
    "youtubeId": "cNwWMW4mxO8"
  },
  "sacred-games": {
    "tagline": "Indian crime thriller television series",
    "summary": "Sacred Games is an Indian Hindi-language neo-noir crime thriller television series based on Vikram Chandra's 2006 novel of the same name. Produced and directed by Vikramaditya Motwane and Anurag Kashyap under the banner of Phantom Films, it is India's first Netflix original series.",
    "youtubeId": "n-dqqfcisd0"
  },
  "asur": {
    "tagline": "2020 Hindi-language Indian mystery web series",
    "summary": "Asur (pronounced [ə.sʊɾ], Sanskrit: असुर, transl. Demon) is an Indian Hindi-language psychological crime thriller streaming television series. The first season was produced by Tanveer Bookwala and aired on Voot while the second season, produced by Bombay Fables, Sejal Shah, Bhavesh Mandalia, and Gaurav Shukla aired on JioCinema.",
    "youtubeId": "4T19X85Akc0"
  },
  "the-office": {
    "tagline": "American mockumentary sitcom (2005–2013)",
    "summary": "The Office is an American mockumentary sitcom television series. It is based on the BBC series The Office created by Ricky Gervais and Stephen Merchant, and adapted for NBC by Greg Daniels.",
    "youtubeId": "L_W-d52QkCY"
  },
  "modern-family": {
    "tagline": "American television sitcom (2009–2020)",
    "summary": "Modern Family is an American television mockumentary sitcom created by Christopher Lloyd and Steven Levitan for ABC. It aired for 11 seasons from September 23, 2009, to April 8, 2020.",
    "youtubeId": "X0lRjbrH-L8"
  }
};
