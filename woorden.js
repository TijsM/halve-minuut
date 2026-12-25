// Woordenlijst. Woorden gescheiden door een komma of een nieuwe regel.
// Regels: niets typisch Nederlands of Belgisch (personen, plaatsen, merken, tv, gerechten),
// en geen alledaagse woorden die in Nederland en Vlaanderen verschillen
// (magnetron/microgolf, jam/confituur, zaklamp/pillamp, ...).
const RUW = {
  mensen: ['Bekende mensen', `
Albert Einstein, Isaac Newton, Marie Curie, Charles Darwin, Galileo Galilei, Stephen Hawking, Leonardo da Vinci, Michelangelo
Pablo Picasso, Salvador Dalí, Claude Monet, Frida Kahlo, Andy Warhol, Banksy
Napoleon Bonaparte, Julius Caesar, Cleopatra, Alexander de Grote, Jeanne d'Arc, Christoffel Columbus, Marco Polo
Neil Armstrong, Joeri Gagarin, Lodewijk XIV, Marie Antoinette, Hendrik VIII, Koningin Elizabeth II
Koning Charles, Prinses Diana, Prins Harry, Meghan Markle, Kate Middleton, Winston Churchill, Mahatma Gandhi, Nelson Mandela
Martin Luther King, Rosa Parks, Abraham Lincoln, George Washington, John F. Kennedy, Barack Obama, Michelle Obama, Donald Trump
Joe Biden, Bill Clinton, Hillary Clinton, Vladimir Poetin, Volodymyr Zelensky, Angela Merkel, Emmanuel Macron, Margaret Thatcher
Boris Johnson, Silvio Berlusconi, Michail Gorbatsjov, Jozef Stalin, Vladimir Lenin, Karl Marx, Mao Zedong, Fidel Castro
Che Guevara, Kim Jong-un, Dalai Lama, Moeder Teresa, Paus Franciscus, Jezus, Boeddha, Mozes
Socrates, Plato, Aristoteles, Pythagoras, Archimedes, Sigmund Freud
William Shakespeare, J.K. Rowling, J.R.R. Tolkien, Agatha Christie, Stephen King, Dan Brown, Roald Dahl, Astrid Lindgren
Hans Christian Andersen, Charles Dickens, Jules Verne, Greta Thunberg
Bill Gates, Steve Jobs, Elon Musk, Mark Zuckerberg, Jeff Bezos, Oprah Winfrey, Gordon Ramsay, Jamie Oliver
David Attenborough, Coco Chanel, Kim Kardashian, Kylie Jenner, Paris Hilton, Naomi Campbell, Heidi Klum
Thomas Edison, Nikola Tesla, Alexander Graham Bell, Henry Ford, Walt Disney
Al Capone, Pablo Escobar, Jack the Ripper, Toetanchamon, Keizer Nero
Harry Houdini, David Copperfield, MrBeast
Brad Pitt, Angelina Jolie, Leonardo DiCaprio, Tom Cruise, Tom Hanks, Julia Roberts, George Clooney, Johnny Depp
Will Smith, Morgan Freeman, Robert De Niro, Al Pacino, Marlon Brando, Marilyn Monroe, James Dean
Charlie Chaplin, Meryl Streep, Nicole Kidman, Scarlett Johansson, Jennifer Lawrence, Jennifer Aniston, Emma Watson, Daniel Craig
Sean Connery, Arnold Schwarzenegger, Sylvester Stallone, Bruce Willis, Jackie Chan, Bruce Lee, Chuck Norris, Dwayne Johnson
Ryan Reynolds, Margot Robbie, Timothée Chalamet, Zendaya, Keanu Reeves, Hugh Grant, Kate Winslet
Jim Carrey, Eddie Murphy, Robin Williams, Rowan Atkinson, Sacha Baron Cohen, Whoopi Goldberg, Danny DeVito, Jack Nicholson
Harrison Ford, Clint Eastwood, Mel Gibson, Sandra Bullock, Cameron Diaz
Steven Spielberg, Quentin Tarantino, Alfred Hitchcock
Penélope Cruz, Antonio Banderas, Matt Damon
Robert Downey Jr., Samuel L. Jackson, Denzel Washington
Demi Moore, Sharon Stone
Ben Stiller, Adam Sandler, John Travolta
Daniel Radcliffe, Orlando Bloom, Macaulay Culkin
Nicolas Cage, Richard Gere
Brigitte Bardot, Gérard Depardieu, Louis de Funès, Stan Laurel, Oliver Hardy
Pamela Anderson, David Hasselhoff, Vin Diesel, Jason Statham
Ronald Reagan, George W. Bush, Kamala Harris
Giorgia Meloni, Recep Tayyip Erdogan, Xi Jinping, Benjamin Netanyahu, Saddam Hoessein, Moammar Kadhafi
Charles de Gaulle, Benito Mussolini, Koningin Victoria, Prins William
Paus Leo XIV, Giorgio Armani
`],

  film: ['Film, tv & verhalen', `
Titanic, Avatar, Jaws, Jurassic Park, Star Wars, Harry Potter, The Lord of the Rings, The Matrix
Inception, Pulp Fiction, The Godfather, Forrest Gump, Gladiator, Braveheart, Rocky, Rambo
Terminator, Alien, Ghostbusters, Back to the Future, Indiana Jones, James Bond, Mission Impossible, Fast & Furious
Pirates of the Caribbean, The Hunger Games, Twilight, Home Alone, Love Actually, Pretty Woman, Dirty Dancing, Grease
Mamma Mia!, The Sound of Music, Mary Poppins, Bridget Jones, Notting Hill, The Notebook, Barbie, Oppenheimer
Fight Club, The Silence of the Lambs, The Shining, Saw, Scream, King Kong, Godzilla
E.T., Men in Black, Top Gun, Die Hard, Joker, La La Land
The Wolf of Wall Street, Ocean's Eleven, Borat, The Hangover, Shrek, Toy Story, Finding Nemo, Frozen
The Lion King, Cars, Ratatouille, Wall-E, Inside Out, Monsters Inc., The Incredibles
Ice Age, Madagascar, Kung Fu Panda, Minions, Bambi, Dombo, Aladdin, Belle en het Beest
De Kleine Zeemeermin, Jungle Book, Vaiana, Mulan, Pocahontas, Tarzan, Lady en de Vagebond, 101 Dalmatiërs
Game of Thrones, Breaking Bad, Friends, The Office, Stranger Things, Squid Game, La Casa de Papel, Peaky Blinders
The Crown, Bridgerton, Grey's Anatomy, Desperate Housewives, Sex and the City, Prison Break, Dexter
The Walking Dead, The Sopranos, The Simpsons, South Park, Family Guy, SpongeBob SquarePants, Pokémon, Dragon Ball
Scooby-Doo, The Flintstones, Tom en Jerry, Bugs Bunny, Mickey Mouse, Donald Duck, Goofy, Dagobert Duck
Popeye, Garfield, Snoopy, De Pink Panther, Asterix en Obelix, De Muppets, Elmo, Teletubbies
Peppa Pig, Paw Patrol, Bob de Bouwer, Barbapapa, Calimero, Winnie de Poeh, Paddington, Pippi Langkous
Baywatch, The A-Team, MacGyver, The Bold and the Beautiful
Mr. Bean, Downton Abbey, How I Met Your Mother, The Big Bang Theory, Emily in Paris
Batman, Superman, Spider-Man, Wonder Woman, The Hulk, Iron Man, Captain America, Thor
Wolverine, Deadpool, Black Panther, Catwoman, The Avengers, Darth Vader, Yoda, Luke Skywalker
Chewbacca, R2-D2, Gandalf, Gollum, Frodo, Voldemort, Hermelien
Sherlock Holmes, Dracula, Frankenstein, Robin Hood, Zorro, Koning Arthur, Merlijn, De drie musketiers
Roodkapje, Assepoester, Sneeuwwitje, Doornroosje, Hans en Grietje, Repelsteeltje, Klein Duimpje, De Gelaarsde Kat
Rapunzel, Pinokkio, Peter Pan, Tinkelbel, Kapitein Haak, Alice in Wonderland, De Tovenaar van Oz, De Kleine Prins
De drie biggetjes, Het lelijke eendje, Ali Baba, Romeo en Julia, Hamlet, Don Quichot, Robinson Crusoe
Moby Dick, Oliver Twist, De Da Vinci Code, Fifty Shades of Grey, Matilda, Mowgli, Quasimodo
Hannibal Lecter, Homer Simpson, Jack Sparrow
Casablanca, Gone with the Wind
Schindler's List, Saving Private Ryan, Interstellar
Planet of the Apes, Mad Max
Scarface, Kill Bill, John Wick
The Exorcist, Chucky
Moulin Rouge, Les Misérables
Sister Act, Mrs. Doubtfire, Jumanji, The Mask
American Pie, Johnny English, Austin Powers
The Devil Wears Prada
Intouchables, Slumdog Millionaire
Encanto, De Aristokatten
Despicable Me, Wallace & Gromit, Shaun het Schaap
CSI
Gossip Girl
Star Trek, Lassie
Inspector Gadget, Teenage Mutant Ninja Turtles, Power Rangers
Tweety, Speedy Gonzales, Minnie Mouse
Baby Yoda, Hagrid
Scrooge, Willy Wonka, De Grinch
De prinses op de erwt, De nieuwe kleren van de keizer, De wolf en de zeven geitjes, Goudlokje
Lara Croft, Dobby`],

  muziek: ['Muziek', `
Michael Jackson, Madonna, Elvis Presley, The Beatles, The Rolling Stones, Queen, ABBA, David Bowie
Freddie Mercury, John Lennon, Paul McCartney, Mick Jagger, Elton John, Prince, Whitney Houston, Tina Turner
Bob Marley, Bob Dylan, Jimi Hendrix, Kurt Cobain, Amy Winehouse, Adele
Beyoncé, Jay-Z, Rihanna, Lady Gaga, Katy Perry, Taylor Swift, Ed Sheeran, Justin Bieber
Bruno Mars, Billie Eilish, Harry Styles, Dua Lipa, Ariana Grande, Miley Cyrus, Selena Gomez, Olivia Rodrigo
Britney Spears, Christina Aguilera, Shakira, Jennifer Lopez, Mariah Carey, Céline Dion, Cher, Kylie Minogue
Robbie Williams, George Michael, Phil Collins, Sting, Bruce Springsteen, Bryan Adams, Bon Jovi
Eminem, Snoop Dogg, 50 Cent, Kanye West, Drake, Tupac, Kendrick Lamar
The Weeknd, Pharrell Williams, Post Malone, Bad Bunny, Lewis Capaldi
David Guetta, Avicii, Daft Punk, Calvin Harris
Coldplay, U2, Metallica, AC/DC, Guns N' Roses, Nirvana, Pink Floyd, Led Zeppelin
Linkin Park, Green Day, Red Hot Chili Peppers, Rammstein, Kiss
Oasis, Imagine Dragons, Maroon 5
Spice Girls, Backstreet Boys, One Direction, Take That, Destiny's Child, The Black Eyed Peas, BTS, Blackpink
Bee Gees, Boney M., Village People, Fleetwood Mac, The Police, Dire Straits, Simon & Garfunkel
Frank Sinatra, Louis Armstrong, Ray Charles, Stevie Wonder, Aretha Franklin, Johnny Cash, Dolly Parton
Édith Piaf, Luciano Pavarotti, Andrea Bocelli, Julio Iglesias, Hans Zimmer
Mozart, Beethoven, Bach, Vivaldi, Chopin, Tsjaikovski
Bohemian Rhapsody, Imagine, Thriller, Billie Jean, Dancing Queen, Wonderwall, Smells Like Teen Spirit, Hotel California
Stairway to Heaven, Purple Rain, Gangnam Style, Macarena, Despacito, YMCA, Last Christmas, Jingle Bells
Stille Nacht, Happy Birthday, We Will Rock You, Sweet Caroline, Let It Go, Baby Shark, My Way
Piano, Viool, Cello, Dwarsfluit, Trompet, Saxofoon, Harp, Accordeon
Drumstel, Elektrische gitaar, Ukelele, Triangel, Doedelzak, Didgeridoo, Panfluit, Xylofoon
Tamboerijn, Trombone, Mondharmonica, Banjo, Orgel, Contrabas, Karaoke, Songfestival
Opera, Musical, Ballet, Tango, Salsa, Flamenco, Wals, Breakdance
Reggae, Jazz, Blues, Techno, Heavy metal, Hiphop, Gospel, Countrymuziek
Dirigent, Koor, Refrein, Luchtgitaar, Playbacken, Jukebox, Discobal
Cliff Richard, Eric Clapton
Lionel Richie
Pink, Alicia Keys, Justin Timberlake
Pitbull, Enrique Iglesias, Ricky Martin
Cardi B, Nicki Minaj
Sabrina Carpenter
Shawn Mendes, James Blunt
Aerosmith
The Beach Boys
Måneskin
Aqua, Wham!
Waka Waka, Barbie Girl, Wannabe, Mambo No. 5, Lambada, Livin' la Vida Loca
Viva la Vida, Rolling in the Deep, Shape of You, Poker Face, Single Ladies
Smoke on the Water, Eye of the Tiger, The Final Countdown, Livin' on a Prayer, Highway to Hell, Seven Nation Army
Yesterday, Hey Jude, Let It Be, Yellow Submarine, Hallelujah
Für Elise, De vier jaargetijden, Het Zwanenmeer
Tuba, Klarinet, Hoorn
Bongo, Castagnetten, Gong, Keyboard, Synthesizer, Basgitaar, Mandoline
Notenbalk, Bladmuziek, Metronoom, Microfoon, Versterker, Koptelefoon, Vinyl, Oorwurm
Discjockey, Meezinger, Slaapliedje, Volkslied, Serenade, Duet, Fanfare
Woodstock, Coachella, Moshpit, Crowdsurfen, Festivalbandje, Grammy
Rock-'n-roll, Punk, Disco
Cancan, Polka, Limbo, Paaldansen, Buikdansen`],

  sport: ['Sport & spel', `
Lionel Messi, Cristiano Ronaldo, Diego Maradona, Pelé, Zinedine Zidane, David Beckham, Neymar, Kylian Mbappé
Ronaldinho, Zlatan Ibrahimovic, Erling Haaland, Luka Modric, Mohamed Salah, Wayne Rooney
Lamine Yamal, José Mourinho, Pep Guardiola, Jürgen Klopp, Thierry Henry
Roger Federer, Rafael Nadal, Novak Djokovic, Serena Williams, Andre Agassi, Carlos Alcaraz, Maria Sjarapova
Michael Jordan, LeBron James, Kobe Bryant, Shaquille O'Neal, Muhammad Ali, Mike Tyson, Conor McGregor, Hulk Hogan
Usain Bolt, Michael Phelps, Simone Biles, Tiger Woods, Tom Brady
Michael Schumacher, Lewis Hamilton, Ayrton Senna, Niki Lauda, Fernando Alonso, Sebastian Vettel, Charles Leclerc, Valentino Rossi
Lance Armstrong, Chris Froome, Tadej Pogacar, Garri Kasparov, Magnus Carlsen, Luke Littler, Magic Johnson
Real Madrid, FC Barcelona, Manchester United, Liverpool, Chelsea, Arsenal, Manchester City, Bayern München
Juventus, AC Milan, Inter Milaan, Paris Saint-Germain, Chicago Bulls, Los Angeles Lakers, New York Yankees
Olympische Spelen, Paralympics, WK voetbal, Champions League, Super Bowl, Wimbledon, Roland Garros, Tour de France
Giro d'Italia, Formule 1, Grand Prix van Monaco, Marathon, Triatlon, Tienkamp, NBA
Voetbal, Tennis, Basketbal, Volleybal, Handbal, Hockey, IJshockey, Rugby
American football, Honkbal, Cricket, Golf, Badminton, Squash, Tafeltennis, Padel
Boksen, Judo, Karate, Taekwondo, Sumoworstelen, Schermen, Kickboksen, Boogschieten
Zwemmen, Schoonspringen, Waterpolo, Roeien, Kanoën, Zeilen, Surfen
Windsurfen, Kitesurfen, Waterskiën, Diepzeeduiken, Raften, Bungeejumpen, Parachutespringen
Skiën, Snowboarden, Langlaufen, Schansspringen, Bobslee, Curling, Kunstschaatsen, Biatlon
Hoogspringen, Verspringen, Sprinten, Kogelstoten, Speerwerpen, Hordelopen, Estafette
Turnen, Trampoline, Gewichtheffen, Fitness, Yoga, Pilates, Zumba, CrossFit
Paardrijden, Dressuur, Rodeo, Polo, Mountainbiken, BMX, Rolschaatsen
Muurklimmen, Bergbeklimmen, Darten, Bowling, Snooker, Biljart, Minigolf, Paintball
Buitenspel, Penalty, Hattrick, Rode kaart, Eigen doelpunt, Hoekschop, Verlenging, VAR
Hole-in-one, Knock-out, Slam dunk, Matchpoint, Tiebreak, Home run, Strike
Gele trui, Gouden medaille, Podium, Wereldrecord, Olympische vlam, Startschot, Fotofinish, Doping
Monopoly, Scrabble, Schaken, Schaakmat, Cluedo, Jenga
Twister, Pictionary, Uno, Poker, Blackjack, Roulette, Bingo, Domino
Sudoku, Kruiswoordraadsel, Rubiks kubus, Yahtzee, Catan, Tetris, Super Mario, Pac-Man
Minecraft, Fortnite, FIFA, Call of Duty, Grand Theft Auto, Mario Kart, The Sims, Candy Crush
Zelda, Sonic, Angry Birds, Wii Sports, Tamagotchi, Verstoppertje, Touwtrekken, Zaklopen
Harry Kane
Andy Murray, Boris Becker, John McEnroe, Jannik Sinner, Venus Williams
Lando Norris
Jonas Vingegaard
Atlético Madrid
Galatasaray
Harlem Globetrotters, Dakar Rally, 24 uur van Le Mans
Europa League, Premier League
US Open, Australian Open
Camp Nou, Wembley, Alpe d'Huez
Snelwandelen, Veldlopen
Schoolslag, Vlinderslag, Rugslag, Borstcrawl, Suppen, Wakeboarden
Touwklimmen, Parkour, Boulderen, Abseilen, Paragliden, Deltavliegen
Karten, Rally, Motorcross, Tijdrit, Massasprint, Spinning
Rolstoelbasketbal, Beachvolleybal, Zaalvoetbal, Frisbee
Armworstelen, Worstelen, Jiujitsu, Kungfu, Thaiboksen
Vrije trap, Omhaal, Kopbal, Schwalbe, Gele kaart, Blessuretijd, Reservebank, Aanvoerdersband
Backhand, Smash, Driepunter, Dribbelen, Touchdown
Scheidsrechter, Lijnrechter, Trainer, Supporter, Hooligan, Cheerleader, Mascotte, Wave
Opwarming, Spierpijn, Stretchen, Push-up, Sit-up, Squat, Planken
Loopband, Hometrainer, Stopwatch, Fluitje, Scheenbeschermers, Bokshandschoen, Springtouw
Stratego, Mastermind, Vier op een rij, Memory, Mikado, Trivial Pursuit
Dammen, Solitaire
Mens erger je niet, Galgje, Weerwolven, Escaperoom, Lasergamen, Flipperkast
Donkey Kong, Roblox, Among Us
Guitar Hero, Pokémon Go, Wordle
Hinkelen, Stoelendans, Ezeltje prik, Blindemannetje, Steen papier schaar, Hoelahoepen`],

  plaatsen: ['Landen & plaatsen', `
Parijs, Londen, Berlijn, Rome, Madrid, Barcelona, Lissabon, Wenen
Praag, Boedapest, Athene, Istanbul, Moskou, Sint-Petersburg, Kopenhagen, Stockholm
Oslo, Helsinki, Reykjavik, Dublin, Edinburgh, Venetië, Florence, Milaan
Napels, Pisa, Verona, Monaco, Nice, Cannes, Marseille, Bordeaux
München, Hamburg, Keulen, Zürich, Genève, Sevilla, Porto, Dubrovnik
Warschau, Krakau, Oxford, Manchester, New York, Los Angeles, San Francisco
Las Vegas, Miami, Chicago, Washington, Boston, New Orleans
Rio de Janeiro, Buenos Aires, Mexico-Stad, Havana, Tokio, Kyoto, Peking, Shanghai
Hongkong, Singapore, Bangkok, Dubai, New Delhi, Jeruzalem, Mekka
Caïro, Marrakesh, Kaapstad, Sydney, Melbourne, Timboektoe, Tsjernobyl
Frankrijk, Duitsland, Italië, Spanje, Portugal, Griekenland, Turkije, Zwitserland
Oostenrijk, Polen, Hongarije, Kroatië, Zweden, Noorwegen, Denemarken, Finland
IJsland, Ierland, Schotland, Rusland, Oekraïne, Roemenië, Bulgarije, Malta
Cyprus, Liechtenstein, Vaticaanstad, Verenigde Staten, Canada, Mexico, Brazilië
Argentinië, Chili, Peru, Colombia, Cuba, Jamaica, Costa Rica, Panama
China, Japan, India, Thailand, Vietnam, Indonesië, Noord-Korea, Zuid-Korea
Mongolië, Nepal, Afghanistan, Iran, Irak, Israël, Saoedi-Arabië, Qatar
Egypte, Marokko, Tunesië, Zuid-Afrika, Kenia, Nigeria, Ethiopië, Madagaskar
Australië, Nieuw-Zeeland, Groenland, Antarctica, Tibet, Siberië, Lapland, Transsylvanië
Toscane, Sicilië, Sardinië, Corsica, Provence, Bretagne, Normandië, Beieren
Andalusië, Catalonië, Tenerife, Mallorca, Ibiza, Kreta, Santorini, Bali
Hawaï, Texas, Californië, Florida, Alaska, Bahama's, Malediven, Seychellen
Zanzibar, Galapagoseilanden, Paaseiland, Alcatraz, Manhattan, Hollywood
Eiffeltoren, Louvre, Notre-Dame, Arc de Triomphe, Champs-Élysées, Versailles, Mont Saint-Michel, Disneyland
Big Ben, Tower Bridge, Buckingham Palace, London Eye, Stonehenge, Loch Ness, Colosseum, Trevifontein
Toren van Pisa, Sixtijnse Kapel, Pompeï, Sagrada Família, Acropolis, Brandenburger Tor
Vrijheidsbeeld, Empire State Building, Times Square, Central Park, Golden Gate Bridge, Witte Huis, Mount Rushmore, Grand Canyon
Niagarawatervallen, Yellowstone, Route 66, Silicon Valley, Wall Street, Area 51, Bermudadriehoek
Machu Picchu, Christusbeeld in Rio, Copacabana, Piramide van Cheops, Sfinx, Taj Mahal
Chinese Muur, Burj Khalifa, Klaagmuur, Rode Plein, Kremlin, Opera van Sydney
Mount Everest, Kilimanjaro, Mont Blanc, Matterhorn, Vesuvius, Etna, Fuji, Himalaya
Alpen, Pyreneeën, Andes, Rocky Mountains, Sahara, Amazonewoud, Great Barrier Reef
Nijl, Amazone, Donau, Seine, Theems, Ganges, Mississippi, Dode Zee
Middellandse Zee, Rode Zee, Zwarte Zee, Stille Oceaan, Atlantische Oceaan, Panamakanaal, Suezkanaal, Kanaaltunnel
Noordpool, Zuidpool, Evenaar, Gibraltar, Côte d'Azur, Gardameer, Balkan, Scandinavië
Bilbao, Valencia, Málaga, Santiago de Compostela, Lyon
Straatsburg, Lourdes, Saint-Tropez
Frankfurt, Düsseldorf
Salzburg
Kiev
Antalya, Cambridge
Toronto, Vancouver
Cancún
Seoul
Phuket
Kabul, Bagdad, Bethlehem, Abu Dhabi
Estland, Letland, Litouwen, Wit-Rusland, Servië, Bosnië
Albanië, Slovenië, Slowakije, Tsjechië, Andorra, Wales
Engeland, Noord-Ierland, Bolivia, Ecuador, Venezuela
Haïti, Dominicaanse Republiek, Puerto Rico
Pakistan, Bangladesh, Sri Lanka, Cambodja, Maleisië, Filipijnen
Taiwan, Kazachstan, Syrië, Libanon
Algerije, Libië
Senegal, Ghana, Kameroen, Tanzania
Namibië, Somalië, Kaapverdië
Bora Bora, Mauritius
Dolomieten, Zwarte Woud, Algarve, Madeira
Canarische Eilanden, Gran Canaria, Rhodos, Mykonos
Kaap de Goede Hoop
Brooklyn, Broadway, Beverly Hills
Chinatown, Montmartre, Sacré-Coeur
Spaanse Trappen, San Marcoplein
Hyde Park, Abbey Road, Downing Street 10, Tower of London, Harrods
Dom van Keulen
Blauwe Moskee, Pentagon, Capitool, Fort Knox
Terracottaleger, Krugerpark
Mont Ventoux, Tafelberg
Comomeer, Oostzee
Caribische Zee, Indische Oceaan`],

  kennis: ['Geschiedenis & wetenschap', `
Eerste Wereldoorlog, Tweede Wereldoorlog, Koude Oorlog, Franse Revolutie, Industriële Revolutie, Val van de Berlijnse Muur, D-Day, Pearl Harbor
Brexit, Maanlanding, Vietnamoorlog
Middeleeuwen, Renaissance, Prehistorie, Steentijd, IJstijd, Romeinse Rijk, Oude Egypte
Kruistochten, Zwarte Dood, Spaanse griep, Slavernij, Apartheid, Guillotine
Paard van Troje, Atlantis, Tien Geboden, Ark van Noach, Adam en Eva, Laatste Avondmaal
Mona Lisa, David van Michelangelo, De Schreeuw, Goudkoorts, Wilde Westen
Viking, Ridder, Samoerai, Ninja, Farao, Piraat
Azteken, Maya's, Inca's, Neanderthaler, Mummie, Hiërogliefen, Romeinse cijfers
Zeus, Poseidon, Aphrodite, Hercules, Achilles, Medusa
Cupido, Icarus, Pegasus, Trojaanse Oorlog
Verenigde Naties, NAVO, Europese Unie, Rode Kruis, Unicef, Greenpeace, FBI, CIA
Interpol, Maffia, Nobelprijs
Democratie, Dictatuur, Communisme, Kapitalisme, Monarchie, Referendum, Staatsgreep
Christendom, Islam, Jodendom, Hindoeïsme, Boeddhisme, Bijbel, Koran, Ramadan
Zwaartekracht, Relativiteitstheorie, Evolutietheorie, Oerknal, Zwart gat, Lichtsnelheid, Kernenergie, Atoombom
Zonnestelsel, Mercurius, Venus, Mars, Jupiter, Saturnus, Neptunus, Pluto
Melkweg, Sterrenbeeld, Grote Beer, Komeet, Meteoriet, Vallende ster, Zonsverduistering, Volle maan
Ruimtestation ISS, Spaceshuttle, Apollo 11, NASA, Satelliet, Astronaut, Telescoop
DNA, Bacterie, Virus, Antibiotica, Penicilline, Vaccinatie, Kloon
Fotosynthese, Atoom, Zuurstof, Waterstof
Helium, Koolstofdioxide, IJzer, Goud, Kwikzilver, Stikstof, Diamant
Pi, Priemgetal, Procent, Driehoek, Parallellogram, Oneindigheid
Broeikaseffect, Ozonlaag, Klimaatverandering, Schaal van Richter, Celsius, Fahrenheit, Eb en vloed
Skelet, Schedel, Ruggengraat, Hersenen, Longen, Lever, Nieren, Blindedarm
Bloedgroep, Hartslag, Adrenaline, Spijsvertering, Trommelvlies, Adamsappel
Boekdrukkunst, Stoommachine, Gloeilamp, Buskruit, Kompas, Microscoop, Thermometer, Röntgenfoto
Placebo, Hypnose, Diabetes, Migraine, Slaapwandelen, Kleurenblind, Dyslexie, Allergie
Alfabet, Morse, Braille, Latijn, Gebarentaal, Hashtag
Tsaar, Sultan, Keizerrijk, Kolonisatie, Ontdekkingsreiziger
Oude Grieken
David en Goliath, Judas
Grafkelder, Catacomben, Sarcofaag, Harnas, Katapult
Schandpaal, Galg, Brandstapel, Duel, Toernooi, Slotgracht, Kerker
Pandora's doos, Sirene
Amnesty International, Artsen Zonder Grenzen
Verkiezingen, Ambassade, Censuur, Propaganda
Burgeroorlog, Vredesverdrag, Wapenstilstand, Vluchteling, Inflatie, Recessie
Emancipatie, Feminisme, Mensenrechten, Demonstratie
Kerstmis, Hemelvaart, Pinksteren, Suikerfeest
Reïncarnatie, Karma, Yin en yang, Pelgrimstocht, Biecht
Statische elektriciteit, Kettingreactie
Lichtjaar, Uranus, Poolster, Maansverduistering
SpaceX, Lancering, Gewichtloosheid, Ruimtepak, Buitenaards leven
Voedselketen
Zout, Radioactiviteit
Aluminium, Koper, Zilver
Breuk, Gemiddelde, Algebra, Vierkantswortel, Cirkel, Kubus
Piramide, Zeshoek, Symmetrie, Kansberekening
Kilometer, Mijl, Liter, Decibel
Calorie, Karaat, Pixel
Tijdzone, Schrikkeljaar, Continent
Aardgas, Steenkool, Windenergie, CO2-uitstoot
Telegraaf, Radio, Laser, Radar, Dynamo
Algoritme, Zwarte doos, Periscoop, Zonnewijzer, Zandloper
Psychologie, Filosofie, Biologie, Scheikunde, Economie
Experiment, Reageerbuis, Laboratorium, Uitvinding, Patent
Klinker, Medeklinker, Werkwoord, Synoniem, Uitroepteken, Puntkomma
Winterslaap, Bestuiving, Instinct, Camouflage, Parasiet`],

  eten: ['Eten & drinken', `
Pizza, Spaghetti, Lasagne, Ravioli, Risotto, Tiramisu, Carpaccio, Pesto
Mozzarella, Parmezaan, Mascarpone, Ciabatta, Bruschetta, Focaccia, Gnocchi, Panna cotta
Sushi, Wasabi, Ramen, Sojasaus, Eetstokjes, Gelukskoekje
Loempia, Dimsum, Pekingeend, Curry, Kroepoek, Tofu
Taco, Burrito, Nacho's, Guacamole, Tortilla, Chili con carne
Paella, Tapas, Gazpacho, Chorizo, Sangria, Churros, Tzatziki, Moussaka
Gyros, Feta, Kebab, Falafel, Hummus, Couscous, Baklava
Hamburger, Hotdog, Cheeseburger, Kipnuggets, Popcorn, Chips, Ketchup, Mosterd
Croissant, Stokbrood, Quiche, Crème brûlée, Macaron, Fondue
Raclette, Camembert, Brie, Foie gras, Escargots, Kikkerbilletjes
Wiener schnitzel, Zuurkool, Apfelstrudel, Goulash, Fish-and-chips
Pannenkoek, Omelet, Spiegelei, Roerei, Cornflakes, Muesli, Havermout, Yoghurt
Brownie, Cheesecake, Muffin, Donut, Cupcake, Appeltaart, Bruidstaart, Verjaardagstaart
Vanille-ijs, Milkshake, Suikerspin, Kauwgom, Lolly, Marsepein, Karamel, Marshmallow
Banaan, Aardbei, Framboos, Kers, Citroen, Limoen, Sinaasappel, Ananas
Mango, Kokosnoot, Watermeloen, Avocado, Granaatappel, Kiwi, Perzik, Peer
Druif, Rozijn, Vijg, Dadel, Abrikoos, Passievrucht, Papaja, Lychee
Tomaat, Komkommer, Wortel, Broccoli, Bloemkool, Aubergine, Courgette, Paprika
Spinazie, Asperge, Artisjok, Champignon, Truffel, Radijs, Rode biet, Pompoen
Zoete aardappel, Rode peper, Gember, Kaneel, Saffraan, Basilicum, Peterselie
Olijfolie, Azijn, Mayonaise, Honing, Ahornsiroop, Boter, Peper en zout, Tabasco
Zalm, Tonijn, Kreeft, Garnaal, Oester, Kaviaar, Sardines
Biefstuk, Kalkoen, Gerookte zalm, Barbecue, Buffet, Picknick, Michelinster
Champagne, Prosecco, Rode wijn, Whisky, Wodka, Tequila, Rum, Gin-tonic
Mojito, Piña colada, Margarita, Bloody Mary, Aperol Spritz, Limoncello
Espresso, Cappuccino, Latte macchiato, Irish coffee, Groene thee, Warme chocolademelk, Smoothie
Tomatensoep, Uiensoep, Caesarsalade, Sandwich, Bagel, Pindakaas, Walnoot, Amandel
Cashewnoot, Pistache, Zonnebloempitten, Rijst, Mais, Linzen, Kikkererwten, Quinoa
Bolognesesaus, Carbonara, Tortellini, Macaroni, Tagliatelle, Pizza Margherita
Salami, Gorgonzola
Minestrone
Sake, Bubbletea, Matcha
Nasi goreng, Saté, Sambal, Kokosmelk
Tikka masala
Kimchi, Wok, Zoetzure saus
Jalapeño
Shoarma, Turkse koffie
Ouzo, Griekse salade, Olijven
Currysaus, Pretzel, Schwarzwalder kirschtaart, Glühwein
Mousse au chocolat
Aioli
Scones, Afternoon tea, Roastbeef, Porridge, Gin, Guinness
Pulled pork, Spareribs, Chicken wings, Coleslaw, Mac and cheese, Cookie
Bananensplit, Sorbet, Softijs, Waterijsje, Slagroomtaart
Carrotcake, Meringue, Peperkoeken huisje, Chocoladefontein
Toffee, Nougat, Winegums, Energiereep, Rijstwafel, Crackers
Volkorenbrood, Zuurdesem, Pitabrood, Toast
Zachtgekookt ei, Eiersalade, Bacon, Worst, Gehakt, Kipfilet
Entrecote, Paté
Kabeljauw, Forel, Makreel, Ansjovis, Calamares
Ui, Aardappel, Aardappelpuree, Rucola, IJsbergsla
Rode kool, Zeewier, Maiskolf, Augurk
Nectarine, Mandarijn, Meloen, Blauwe bes, Braam, Cranberry, Pruim
Dragonfruit, Rabarber, Fruitsalade, Appelmoes, Appelsap
Rozemarijn, Tijm, Oregano, Munt, Koriander, Bieslook
Nootmuskaat, Kruidnagel, Vanillestokje
Hazelnoot, Pinda's, Bouillonblokje
Marinade, Barbecuesaus, Pepersaus
Suiker, Bloem, Gist, Bakpoeder
Cola, Tonic, IJsthee, Energiedrank, Sojamelk
Havermelk, Kamillethee, IJskoffie, Instantkoffie
Cognac, Port, Martini, Baileys, Jägermeister, Absint
Caipirinha
Fooi, Voorgerecht, Dessert, Brunch, Foodtruck, Drive-in, Afhaalmaaltijd
Koksmuts, Menukaart, Doggybag, Vegan, Glutenvrij, Lactose-intolerant, Vasten`],

  natuur: ['Dieren & natuur', `
Olifant, Giraf, Leeuw, Tijger, Zebra, Neushoorn, Nijlpaard, Krokodil
Luipaard, Jachtluipaard, Panter, Hyena, Gorilla, Chimpansee, Orang-oetan, Baviaan
Kameel, Dromedaris, Lama, Alpaca, Kangoeroe, Koala, Vogelbekdier
Reuzenpanda, IJsbeer, Grizzlybeer, Wasbeer, Wolf, Vos, Lynx, Coyote
Eland, Rendier, Hert, Bizon, Buffel
Luiaard, Miereneter, Gordeldier, Stokstaartje, Stinkdier, Bever, Otter, Das
Egel, Eekhoorn, Mol, Vleermuis, Konijn, Cavia, Hamster, Chinchilla
Blauwe vinvis, Orka, Dolfijn, Walrus, Zeehond, Witte haai, Hamerhaai
Kwal, Zeepaardje, Zeester, Goudvis, Piranha, Kogelvis, Paling
Clownvis, Zwaardvis, Krab, Schildpad, Kikker, Salamander
Kameleon, Leguaan, Gekko, Cobra, Ratelslang, Boa constrictor, Anaconda
Adelaar, Uil, Valk, Gier, Papegaai, Kaketoe, Toekan, Kolibrie
Pinguïn, Flamingo, Pelikaan, Struisvogel, Pauw, Zwaan, Ooievaar, Specht
Meeuw, Duif, Raaf, Ekster, Zwaluw, Koekoek, Haan, Dodo
Bij, Wesp, Hommel, Mug, Vlinder, Libel, Sprinkhaan, Krekel
Lieveheersbeestje, Kakkerlak, Mier, Bidsprinkhaan, Schorpioen, Vogelspin, Zwarte weduwe, Duizendpoot
Regenworm, Slak, Teek, Vlo, Rups, Vuurvliegje
Paard, Pony, Ezel, Koe, Stier, Schaap, Geit, Varken
Labrador, Duitse herder, Poedel, Chihuahua, Golden retriever, Teckel, Husky, Bulldog
Siamese kat, Eenhoorn, Draak, Feniks, Zeemeermin, Monster van Loch Ness, Yeti, Bigfoot
Tyrannosaurus rex, Triceratops, Mammoet, Sabeltandtijger, Velociraptor, Uitgestorven
Roos, Zonnebloem, Madeliefje, Paardenbloem, Orchidee, Klaproos, Lavendel, Lelie
Cactus, Bamboe, Klimop, Brandnetel, Klavertjevier, Paddenstoel, Vleesetende plant, Bonsai
Eik, Kerstboom, Palmboom, Kastanje
Vulkaan, Aardbeving, Tsunami, Orkaan, Tornado, Lawine, Overstroming, Bosbrand
Regenboog, Bliksem, Donder, Hagel, Mist, Noorderlicht, Zonsondergang, Zandstorm
Waterval, Gletsjer, IJsberg, Woestijn, Oase, Jungle, Moeras
Geiser, Grot, Druipsteen, Koraalrif, Fjord, Drijfzand, Getijden
Rode panda
Poema, Sneeuwluipaard, Poolvos
Tasmaanse duivel, Stekelvarken, Fret
Capibara, Marmot
Haas, Rat, Muis, Zeeotter, Zeeleeuw
Bultrug
Karper, Snoek, Haring
Inktvis, Zee-egel, Mossel, Plankton
Hagedis, Alligator, Adder, Python
Merel, Mus, Roodborstje, Koolmees, Nachtegaal
Kraai, Spreeuw
Eend, Gans, Kip, Kuiken, Fazant, Reiger
Albatros, Papegaaiduiker, Kanarie, Parkiet
Oorworm, Pissebed, Wandelende tak, Zilvervisje
Bladluis, Mot, Fruitvlieg, Bijenkoningin, Cocon, Mierenhoop
Ree, Gazelle, Berggeit
Veulen, Lam, Kalf, Hengst, Merrie, Ram
Rottweiler, Dobermann, Boxer, Beagle, Jack Russell
Sint-bernard, Corgi, Bordercollie, Straathond, Puppy
Kitten, Zwarte kat, Naaktkat
Brontosaurus, Oermens, Weerwolf
Krokus, Sneeuwklokje, Hortensia, Pioenroos
Viooltje, Geranium, Vergeet-mij-nietje, Edelweiss
Aloë vera, Varen, Mos, Distel, Riet, Waterlelie, Onkruid, Maretak
Hulst
Treurwilg, Olijfboom, Kokospalm, Eikel, Dennenappel
Vliegenzwam, Jaarringen, Boomstronk, Boomschors
Onweer, Motregen, Stortbui, IJzel, Hittegolf, Droogte
Dauw, Smog
Lente, Zomer, Herfst, Winter, Zonsopgang, Schemering
Lava, Krater, Marmer, Krijt
Klif, Duin, Baai, Schiereiland, Eiland, Vallei, Ravijn
Regenwoud
Zandbank, Zeewater, Edelsteen
Robijn, Smaragd, Saffier`],

  merken: ['Merken & technologie', `
Coca-Cola, Pepsi, Fanta, Sprite, Red Bull, Nespresso, Starbucks, McDonald's
Burger King, KFC, Subway, Domino's, Pizza Hut, Ben & Jerry's, Häagen-Dazs, Magnum
Nutella, Oreo, Snickers, Twix, KitKat, Toblerone, M&M's, Kinder Surprise
Pringles, Tic Tac, Haribo, Ferrero Rocher, Skittles, Kellogg's
Nike, Adidas, Puma, Reebok, Converse, Vans, Crocs, Birkenstock
Levi's, H&M, Zara, Primark, Lacoste, Ralph Lauren, Tommy Hilfiger, Calvin Klein
Gucci, Prada, Louis Vuitton, Chanel, Dior, Hermès, Versace, Dolce & Gabbana
Rolex, Swatch, Cartier, Tiffany, Swarovski, Pandora, Ray-Ban, Victoria's Secret
Ferrari, Lamborghini, Porsche, Mercedes, BMW, Audi, Volkswagen, Tesla
Toyota, Ford Mustang, Jeep, Volvo, Fiat 500, Mini Cooper, Rolls-Royce, Bentley
Aston Martin, Jaguar, Land Rover, Renault, Peugeot, Citroën, Vespa, Harley-Davidson
Volkswagen Kever, Lada, Smart, Michelinmannetje, Boeing, Airbus, Concorde, Ryanair
Apple, iPhone, iPad, AirPods, Samsung, Nokia, BlackBerry, Huawei
Microsoft, Windows, Excel, PowerPoint, Google, Google Maps, YouTube, Wikipedia
Facebook, Instagram, TikTok, Snapchat, WhatsApp, X (Twitter), LinkedIn, Pinterest
Netflix, Spotify, Disney+, Amazon, eBay, AliExpress, Airbnb, Uber
Tinder, Skype, Zoom, Shazam, Duolingo, Strava, PayPal, Bitcoin
ChatGPT, Siri, Alexa, PlayStation, Nintendo, Game Boy, Xbox
LEGO, Playmobil, Transformers, Hot Wheels, Furby, Play-Doh, My Little Pony, Hello Kitty
IKEA, Lidl, Aldi, FedEx, DHL, Lonely Planet, Vogue, National Geographic
Gillette, Nivea, L'Oréal, Colgate, Durex, Tupperware, Swiffer, Dyson
Post-it, Tipp-Ex, Polaroid, GoPro, Canon, Kodak
Visa, MasterCard, CNN, BBC, MTV, Playboy, Cirque du Soleil
Wifi, Bluetooth, USB-stick, Wachtwoord, QR-code, Emoji, Selfie, Podcast
Drone, 3D-printer, Virtual reality, Kunstmatige intelligentie, Robot, Hologram, Zelfrijdende auto, Zonnepaneel
Hacker, Computervirus, Spam, Influencer, Livestream, Screenshot, Vliegtuigmodus
Walkman, Cassettebandje, Videorecorder, Diskette, Cd-speler, Platenspeler, Fax, Typemachine
Telefooncel, Muismat, Toetsenbord, Printer, Laptop, Batterij, Stekker, Afstandsbediening
7UP, Dr Pepper, Lipton, Nescafé
Monster Energy, Capri-Sun, Jack Daniel's, Johnnie Walker, Bacardi, Smirnoff
Bounty, Milky Way, Milka, Lindt, After Eight, Smarties
Chupa Chups, Doritos, Cheetos, Lay's, Babybel
La Vache qui rit, Danone, Heinz, Maggi, Knorr
Dunkin' Donuts, Five Guys, Hard Rock Cafe
Asics, New Balance, Speedo
The North Face, Timberland, Dr. Martens, UGG, Louboutin
Armani, Hugo Boss
Shein, Bershka
Wonderbra, Decathlon, Foot Locker, Sephora, The Body Shop
Samsonite, Eastpak
Ford, Chevrolet, Cadillac, Hummer
Honda, Nissan, Mazda, Suzuki, Hyundai, Kia
Opel, Seat, Skoda, Alfa Romeo, Maserati, Bugatti
McLaren, Dacia, Volkswagenbusje, Fiat Panda
Yamaha, Kawasaki, Ducati
John Deere, Eurostar, TGV
Orient Express, easyJet, British Airways, Air France, Lufthansa, Hilton
FlixBus, Trivago
MacBook, iPod, Apple Watch, App Store, Android, Google Translate
Street View, Gmail, Outlook, Microsoft Teams, Word, Photoshop
Hotmail, Yahoo, MSN Messenger, Reddit
FaceTime
HBO, Prime Video, Apple TV, Warner Bros., Pixar
Marvel, Discovery Channel, Eurosport
Elle
HP, Dell
Sony, Panasonic, Siemens, Bosch, Miele
Bose, Sonos, JBL
Nikon, Garmin, Kindle, Motorola
Starlink
Fisher-Price, Nerf, Beyblade
Ravensburger, Labubu
Ariel
Dove, Axe, Head & Shoulders
Oral-B, Pampers
Tampax, Viagra, Aspirine, Botox, Vicks
Bic, Stabilo, Pritt, Zippo
Marlboro, Duracell, Kärcher
WD-40, Ducttape, Tefal, Thermomix, KitchenAid
Toys "R" Us, Vinted, Temu
`],

  leven: ['Dagelijks leven', `
Paraplu, Tandenborstel, Schaar, Hamer, Schroevendraaier, Zaag, Ladder, Kruiwagen
Stofzuiger, Wasmachine, Strijkijzer, Koelkast, Broodrooster, Blender
Kurkentrekker, Blikopener, Notenkraker, Theelepel, Champagneglas, Servet, Kaasrasp, Deegrol
Bed, Hangmat, Schommelstoel, Boekenkast, Spiegel, Kroonluchter, Wekker, Kaars
Trap, Lift, Roltrap, Balkon, Kelder, Zolder, Open haard, Deurbel
Sleutelbos, Portemonnee, Rugzak, Koffer, Verrekijker, Vergrootglas, Zakmes, Horloge
Bikini, Pyjama, Sjaal, Riem, Trouwjurk, Sneakers, Hoge hakken
Zonnebril, Oorbellen, Piercing, Tatoeage, Snor, Baard, Pruik, Lippenstift
Nagellak, Parfum, Mascara, Scheermes, Shampoo, Kam, Bubbelbad, Sauna
Brandweerman, Politieagent, Tandarts, Chirurg, Dierenarts, Piloot, Stewardess, Buschauffeur
Kapper, Bakker, Kok, Ober, Tuinman, Loodgieter, Elektricien
Architect, Rechter, Detective, Spion, Journalist, Fotograaf, Boer, Visser
Clown, Goochelaar, Acrobaat, Buikspreker, Stand-upcomedian, Stuntman, Model, Babysitter
Fiets, Motorfiets, Tram, Metro, Hogesnelheidstrein, Taxi, Vrachtwagen, Caravan
Limousine, Helikopter, Straaljager, Zeppelin, Luchtballon, Raket
Onderzeeër, Cruiseschip, Zeilboot, Gondel, Kano, Veerboot, Vuurtoren
Tractor, Hijskraan, Ambulance, Brandweerwagen, Step, Tandem, Kinderwagen
Luchthaven, Paspoort, Handbagage, Jetlag, Douane, Boardingpass, Tolweg, Zebrapad
Bruiloft, Huwelijksreis, Verjaardag, Begrafenis, Vrijgezellenfeest, Babyshower, Verloving, Echtscheiding
Kerstman, Halloween, Valentijnsdag, Oudejaarsavond, Vuurwerk, Carnaval, Pasen, 1 april
Black Friday, Vrijdag de dertiende, Adventskalender, Kerstbal, Confetti, Surpriseparty, Goede voornemens
Circus, Kermis, Reuzenrad, Dierentuin, Pretpark, Bioscoop, Museum, Bibliotheek
Casino, Discotheek, Strand, Zandkasteel, Zwembad, Speeltuin, Glijbaan, Kampvuur
Kamperen, Tent, Slaapzak, Rondreis, Safari, Skivakantie, All-inclusive, Souvenir
Ziekenhuis, Gevangenis, Kerk, Moskee, Tempel, Klooster, Kasteel, Wolkenkrabber
Rolstoel, Krukken, Gipsverband, Stethoscoop, Verkoudheid, Hooikoorts, Hik, Kater
Huiswerk, Schoolbord, Examen, Spijbelen, Zomervakantie, Diploma, Spiekbriefje
Sollicitatiegesprek, Vergadering, Ontslag, Pensioen, Staking, Loonsverhoging, Thuiswerken, Burn-out
Verliefdheid, Jaloezie, Heimwee, Hoogtevrees, Claustrofobie, Nachtmerrie, Déjà vu, Slappe lach
Snurken, Niezen, Gapen, Fluisteren, Kietelen, Blozen, Zoenen, Knipogen
Duimzuigen, Nagelbijten, Handstand, Koprol, Moonwalk, Radslag, High five
Tweeling, Schoonmoeder, Puber, Opa en oma, Buurman, Vegetariër, Astroloog, Miljonair
Horoscoop, Tarotkaarten, Glazen bol, Voodoopop, Spookhuis, Vampier, Zombie, Heks
Loterij, Jackpot, Spaarvarken, Schatkist, Belasting, Hypotheek, Veiling, Rommelmarkt
Bril, Contactlenzen, Gehoorapparaat, Wandelstok, Sleutelhanger, Aansteker, Lucifer, Asbak
Lamp, Kerstverlichting, Lichtschakelaar, Rookmelder, Brandblusser
Alarm, Hangslot, Kluis, Beveiligingscamera, Schrikdraad, Valkuil, Muizenval, Vliegenmepper
Touw, Ketting, Spijker, Schroef, Boormachine, Waterpas
Verfkwast, Verfroller, Lijm, Nietpistool, Vijl, Bijl, Gereedschapskist
Postzegel, Envelop, Pakketje, Liefdesbrief, Uitnodiging, Dagboek, Visitekaartje
Krant, Tijdschrift, Stripverhaal, Kookboek, Woordenboek, Encyclopedie, Atlas, Reisgids
Kalender, Fotoalbum, Knuffelbeer, Pop, Poppenhuis, Hobbelpaard, Knikker, Jojo
Vlieger, Ballon, Zeepbel, Waterpistool, Boemerang, Speelgoedtrein
Eerste kus, Blind date, Ruzie, Huwelijksaanzoek, Bruidsboeket, Schoonvader
Stiefmoeder, Peuter, Baby, Nicht, Enig kind, Adoptie
Zwangerschap, Bevalling, Geboortekaartje, Echo, Couveuse, Wiegje, Borstvoeding, Babyfoon
Dubbelganger, Dakloze, Bedelaar, Toerist, Vrijwilliger
Optimist, Pessimist, Perfectionist, Workaholic, Betweter, Dagdromer, Roddelaar
Ochtendmens, Waaghals, Pechvogel
Ochtendhumeur, Winkelen, Garantie, Kortingscode, Cadeaubon
Wachtrij, Wachtkamer, Geheim, Leugen, Belofte, Weddenschap
Mop, Woordspeling, Tongbreker, Raadsel, Complottheorie, Bijgeloof, Toeval
Stilte, Eenzaamheid, Geluk, Pech, Vrijheid, Eerlijkheid, Geduld, Nieuwsgierigheid
Applaus, Staande ovatie, Handtekening, Vingerafdruk, Handdruk, Duim omhoog, Middelvinger, Kushandje
Omhelzing, Schouderklopje, Buiging, Salueren, Rode loper
Benzine, Laadpaal, Vuilniswagen, Flitspaal, Betonmolen
Straatmuzikant, Levend standbeeld, Graffiti, Flashmob, Zwerfvuil, Straatlantaarn`],

  beroepen: ['Beroepen', `
Advocaat, Notaris, Boekhouder, Bankier, Verzekeringsagent
Huisarts, Psychiater, Psycholoog, Verpleegkundige, Apotheker, Oogarts, Kinderarts
Hersenchirurg, Plastisch chirurg, Logopedist, Diëtist
Leraar, Schooldirecteur, Professor, Bibliothecaris, Rij-instructeur, Zwemleraar, Yogaleraar
Burgemeester, Minister, President, Premier, Diplomaat, Koning, Ambassadeur
Soldaat, Generaal, Kapitein, Matroos, Scherpschutter
Lijfwacht, Portier, Bewaker, Rechercheur
Timmerman, Metselaar, Schilder, Glazenwasser, Schoorsteenveger
Slotenmaker, Schoenmaker, Kleermaker, Goudsmid, Pottenbakker
Smid, Mijnwerker, Houthakker, Boswachter, Jager, Herder, Imker
Bloemist
Kunstenaar, Beeldhouwer, Schrijver, Dichter, Vertaler, Tolk
Acteur, Regisseur, Cameraman, Danser, Operazanger
Pianist, Drummer, Rapper, Componist, Presentator, Nieuwslezer
Vuurspuwer, Jongleur, Koorddanser, Degenslikker, Waarzegger, Hypnotiseur
Barman, Barista, Sommelier, Pizzabakker, Afwasser
Schoonmaker, Vuilnisman, Postbode, Koerier, Pizzakoerier
Taxichauffeur, Luchtverkeersleider
Automonteur, Ingenieur
Programmeur, Webdesigner, Vlogger
Wetenschapper, Archeoloog, Bioloog, Astronoom, Meteoroloog
Priester, Paus, Monnik, Non, Imam, Rabbijn, Bisschop
Secretaresse, Receptionist, Directeur, Manager, Stagiair, Conciërge
Verkoper, Autoverkoper
Visagist, Tatoeëerder, Modeontwerper, Topmodel, Pedicure, Masseur
Skileraar, Reisleider, Gids, Duikinstructeur
Profvoetballer, Wielrenner, Jockey, Autocoureur, Bokser, Stierenvechter, Bodybuilder
Doodgraver, Beul, Nar, Butler, Kamermeisje
Au pair, Weddingplanner, Paparazzo, Stemacteur, Zakkenroller
Krantenjongen, Straatveger, Parkeerwachter`],

  lichaam: ['Lichaam & gezondheid', `
Voorhoofd, Wenkbrauw, Wimper, Ooglid, Pupil, Oorlel, Neusgat, Wang
Kin, Kaak, Lip, Tong, Tand, Tandvlees
Keel, Nek, Schouder, Oksel, Elleboog, Pols, Vuist, Duim
Wijsvinger, Ringvinger, Vingernagel, Handpalm, Borstkas, Navel, Buik
Heup, Bil, Dij, Knie, Knieschijf, Scheenbeen, Kuit, Enkel
Hiel, Grote teen, Achillespees, Sleutelbeen, Ribbenkast
Hart, Maag, Darmen, Blaas
Ader, Zenuw
Spier, Biceps, Sixpack, Gewricht
Huid, Porie, Zweet, Traan, Speeksel, Snot, Oorsmeer, Kippenvel
Sproeten, Moedervlek, Litteken, Rimpel, Puistje, Mee-eter, Eelt
Blaar, Wrat, Blauwe plek, Schaafwond, Splinter, Insectenbeet, Zonnesteek
Hoofdroos, Haaruitval, Krullen, Paardenstaart, Vlecht, Dreadlocks, Hanenkam
Kale kop, Stoppelbaard, Bakkebaarden, Borsthaar, Okselhaar, Permanent, Highlights, Grijze haren
Griep, Koorts, Hoest, Keelpijn, Loopneus, Hoofdpijn, Buikpijn, Rugpijn
Tandpijn, Oorontsteking, Longontsteking, Astma, Hyperventilatie, Flauwvallen, Duizeligheid
Misselijkheid, Wagenziek, Zeeziek, Voedselvergiftiging, Diarree
Waterpokken, Mazelen, Malaria, Pest
Quarantaine, Epidemie, Pandemie, Besmetting, Immuunsysteem
Eczeem, Reuma
Hernia, Whiplash, Hersenschudding, Botbreuk, Verstuikte enkel, Tenniselleboog
Bloeddruk, Pacemaker, Transplantatie, Donor, Bloedtransfusie
ADHD, Fobie, Paniekaanval
Slapeloosheid, Aambeien, Overgewicht, Verslaving, Geheugenverlies
Pil, Zetpil, Hoestdrank, Zalf, Neusspray, Oogdruppels, Paracetamol, Pijnstiller
Slaappil, Vitamine C, Infuus, Injectienaald, Verdoving, Narcose
Operatie, Openhartoperatie, Keizersnede, Facelift, Liposuctie, Neuscorrectie, Borstvergroting
Reanimatie, EHBO, Brancard, Defibrillator, Intensive care, Operatiekamer
MRI-scan, Diagnose, Bijsluiter
Beugel, Kunstgebit, Gaatje, Flosdraad, Mondwater
Prothese, Glazen oog, Bijziend, Blindengeleidehond, Lui oog
Massage, Acupunctuur, Meditatie, Mindfulness, Dieet
Detox, Eiwitshake, Zonnebank, Gezichtsmasker, Stoombad, IJsbad
Scheet, Zweetvoeten, Mondgeur, Slaapzand, Groeispurt
Puberteit, Overgang, Menstruatie, Navelstreng`],

  mode: ['Kleding & mode', `
Jeans, T-shirt, Hoodie, Blouse, Naveltruitje
Blazer, Smoking, Avondjurk
Minirok, Tutu, Hotpants, Legging, Joggingbroek, Skinny jeans
Zwembroek, Badpak, Wetsuit, Onesie, Trainingspak
Sokken, Kniekousen, Netkousen, Panty, Boxershort, String, Slip
Beha, Korset, Lingerie, Badjas, Pantoffels, Slaapmasker
Winterjas, Regenjas, Bontjas, Leren jas, Bodywarmer
Poncho, Cape, Handschoenen, Wanten, Oorwarmers, Muts, Pet, Hoge hoed
Cowboyhoed, Strohoed, Baret, Sombrero, Tulband, Hoofddoek, Bandana, Bolhoed
Kimono, Sari, Kilt, Boerka, Lederhose, Hawaïhemd
Sandalen, Teenslippers, Laarzen, Regenlaarzen, Cowboylaarzen, Naaldhakken, Plateauzolen
Balletschoenen, Voetbalschoenen, Wandelschoenen, Ballerina's
Veters, Schoenlepel, Rits, Knoop, Capuchon, Broekzak
Mouw, Kraag, Decolleté
Armband, Verlovingsring, Trouwring, Navelpiercing
Broche, Manchetknopen, Diadeem, Tiara, Kroon, Haarspeld, Haarband, Zakhorloge
Handtas, Schoudertas, Toilettas
Zijde, Katoen, Wol, Leer, Fluweel
Bont
Strepen, Stippen, Luipaardprint, Schotse ruit
Neonkleuren, Marineblauw, Turquoise, Beige
Catwalk, Paspop, Modeshow, Vintage, Tweedehands
Kledingkast, Kapstok, Paskamer, Prijskaartje, Dresscode
Naaimachine, Naald en draad, Vingerhoed, Breinaald, Haken, Borduren
Foundation, Oogschaduw, Eyeliner, Concealer, Lipgloss, Nepwimpers
Kunstnagels, Nagelvijl, Aftershave, Deodorant, Haargel, Haarlak, Droogshampoo
Bodylotion, Zelfbruiner, Handcrème, Epileren, Waxen
Knot, Afrokapsel
Verkleedkleren, Uniform, Schooluniform, Doktersjas, Carnavalskostuum, Superheldenpak, Kogelvrij vest`],

  huis: ['Huis & tuin', `
Voordeur, Achterdeur, Deurmat, Deurklink, Kattenluik, Brievenbus, Huisnummer
Gang, Woonkamer, Slaapkamer, Badkamer, Keuken, Eetkamer, Garage
Dakraam, Dakterras, Dakpan, Dakgoot, Schoorsteen, Gordijn
Rolgordijn, Vensterbank, Behang, Parket, Tapijt, Vloerverwarming, Plafond, Centrale verwarming
Kachel, Thermostaat, Airco, Ventilator, Stopcontact
Poef, Salontafel, Eettafel, Barkruk, Klapstoel
Bureau, Bureaustoel, Wandklok
Koekoeksklok, Schilderij, Geurkaars, Vaas, Bloempot
Kamerplant, Aquarium, Vogelkooi, Kattenbak, Krabpaal, Hondenmand, Hamsterwiel, Terrarium
Stapelbed, Hemelbed, Waterbed, Matras, Hoofdkussen, Elektrische deken, Nachtkastje
Leeslamp, Lavalamp, Bureaulamp, Theelichtje
Televisie, Luidspreker, Spelcomputer, Beamer, Babybedje
Oven, Fornuis, Diepvries, Waterkoker, Koffiezetapparaat, Mixer, Keukenrobot, Airfryer
Snelkookpan, Fonduestel
Snijplank, Broodmes, Steelpan, Bakvorm, Ovenwant
Pollepel, Spatel, Knoflookpers, Pepermolen, Trechter
Maatbeker, Zeef, Aluminiumfolie, Bakpapier, Thermosfles
Bord, Vork, Mes, Lepel, Wijnglas, Bierglas, Theepot, Suikerpot
Dienblad, Onderzetter, Tafelkleed, Placemat, Karaf, IJsblokjes, Flesopener
Douche, Ligbad, Kraan, Badeend, Handdoek, Washandje, Badmat
Wc-borstel, Toiletpapier, Bidet, Tandpasta, Weegschaal, Haardroger, Pincet
Strijkplank, Wasmand, Waslijn, Wasmiddel, Bezem, Emmer
Spons, Stofdoek, Afwasmiddel, Afwasborstel, Vuilniszak, Robotstofzuiger
Verhuizing, Inbraak, Lekkage, Kortsluiting, Verstopte wc, Schimmel, Renovatie
Appartement, Penthouse, Villa, Bungalow, Boerderij, Woonboot, Boomhut
Iglo, Tipi, Chalet, Blokhut, Studentenkamer, Vakantiehuis
Gazon, Bloembed, Moestuin, Composthoop, Tuinhuis, Terras, Vijver, Fontein
Tuinkabouter, Vogelhuisje, Vogelverschrikker, Tuinslang, Gieter, Spade, Hark, Snoeischaar
Heggenschaar, Bladblazer, Kettingzaag, Tuinstoel, Parasol, Ligstoel, Jacuzzi, Schommel
Wip, Zandbak, Klimrek, Vuurkorf`],

  reizen: ['Reizen & verkeer', `
Vliegtuig, Privéjet, Dubbeldekker, Stoomtrein, Slaaptrein, Goederentrein, Kabelbaan
Monorail, Schoolbus, Riksja
Tuktuk, Paardenkoets, Arrenslee, Hondenslee, Slee, Skateboard, Eenwieler, Bakfiets
Elektrische fiets, Vouwfiets, Ligfiets, Driewieler, Scooter, Quad, Sneeuwscooter
Sportwagen, Cabrio, Oldtimer, Lijkwagen
Politiewagen, Takelwagen, Bulldozer, Graafmachine, Tank
Roeiboot, Speedboot, Catamaran, Jacht, Containerschip, Vliegdekschip, IJsbreker
Vissersboot, Jetski, Waterfiets, Rubberboot, Reddingsboot, Piratenschip
Stuur, Koppeling, Gaspedaal, Handrem, Versnellingspook, Achteruitkijkspiegel, Ruitenwisser
Claxon, Koplamp, Uitlaat, Motorkap, Reservewiel
Airbag, Autogordel, Kinderzitje, Cruisecontrol, Trekhaak, Dakkoffer, Nummerplaat, Navigatiesysteem
Fietsbel, Fietspomp, Fietsslot, Fietshelm, Fietsketting, Zadel, Bagagedrager, Zijwieltjes
Snelweg, Kruispunt, Rotonde, Tunnel, Brug, Ophaalbrug, Hangbrug, Viaduct
Fietspad, Doodlopende straat, Eenrichtingsverkeer, Verkeersdrempel, Spoorwegovergang, Stopbord, Voorrang
File, Omleiding, Spookrijder, Kettingbotsing, Aanrijding, Lekke band
Tankstation, Carwash, Parkeerboete, Parkeerplaats, Alcoholtest, Rijbewijs, Rijexamen
Inhalen, Achteruit inparkeren, Carpoolen, Liften, Roadtrip
Perron, Conducteur, Eerste klas, Vertraging, Overstap
Gate, Landingsbaan, Verkeerstoren, Bagageband, Metaaldetector, Bodyscan, Taxfreeshop
Businessclass, Gangpad, Raamplaats, Nooduitgang, Zwemvest, Zuurstofmasker, Turbulentie, Noodlanding
Visum, Reisverzekering, Wereldstekker, Nekkussen
Rolkoffer, Backpacken, Wereldreis, Interrail, Weekendje weg, Last minute
Hotel, Hostel, Bed and breakfast, Camping, Glamping, Motel, Resort
Roomservice, Ontbijtbuffet, Minibar, Kamersleutel, Animatieteam
Campingstoel
Strandstoel, Duikbril, Snorkel, Zwembandje, Surfplank
Rondvaart, Stadswandeling, Audiogids, Selfiestick, Bezienswaardigheid, Uitkijktoren
Afdingen, Vakantieliefde
Skilift, Skipiste, Zwarte piste, Skibril, Skischoenen, Après-ski, Sneeuwketting
Bergwandeling, Berghut, Wegwijzer`],

  doen: ['Doen & voelen', `
Lachen, Huilen, Schreeuwen, Zingen, Dansen, Springen, Rennen, Kruipen
Klimmen, Vallen, Struikelen, Sluipen, Hinken, Huppelen, Marcheren
Tillen, Duwen, Trekken, Gooien, Vangen, Schoppen, Klappen
Zwaaien, Wijzen, Knikken, Schudden, Bukken, Hurken, Balanceren
Slapen, Dromen, Uitslapen, Wakker schrikken, Kwijlen
Eten, Drinken, Kauwen, Slikken, Likken, Proeven, Boeren, Smakken
Koken, Bakken, Frituren, Roeren, Snijden, Schillen, Raspen
Kneden, Invriezen, Ontdooien, Aanbranden, Afwassen, Tafeldekken
Strijken, Opruimen, Vouwen, Naaien, Breien, Verven
Zagen, Boren, Timmeren, Lijmen, Meten, Graven
Zaaien, Snoeien, Oogsten, Plukken, Water geven, Grasmaaien
Vissen, Jagen, Vogels spotten, Wandelen, Fietsen, Joggen, Schaatsen
Lezen, Schrijven, Tekenen, Schilderen, Kleuren, Knutselen, Fotograferen, Filmen
Typen, Bellen, Swipen, Scrollen, Downloaden, Uploaden, Googelen
Kopiëren en plakken, Inloggen, Videobellen, Streamen, Gamen, Bingewatchen, Zappen
Praten, Liegen, Fluiten, Neuriën, Stotteren, Mompelen
Onderhandelen, Overtuigen, Plagen, Beledigen, Opscheppen, Klagen
Flirten, Trouwen, Scheiden, Hand vasthouden, Daten, Versieren, Ghosten
Sparen, Lenen, Betalen, Beleggen, Gokken, Ruilen, Stelen, Weggeven
Verhuizen, Emigreren, Afstuderen, Spieken, Studeren, Nablijven
Douchen, Scheren, Haren wassen, Aankleden, Krabben, Neuspeuteren
Hoesten, Zweten, Bibberen, Overgeven, Bloeden, Knarsetanden
Verstoppen, Zoeken, Verdwalen, Ontsnappen, Achtervolgen, Bespioneren, Afluisteren
Imiteren, Poseren
Blijdschap, Verdriet, Woede, Angst, Walging, Verbazing, Schaamte, Trots
Verveling, Opluchting, Teleurstelling, Dankbaarheid, Medelijden, Schuldgevoel, Hoop, Wanhoop
Zenuwachtigheid, Stress, Ongeduld, Twijfel, Vertrouwen, Haat, Liefde
Liefdesverdriet, Vlinders in je buik, Liefde op het eerste gezicht, Plankenkoorts, Faalangst, Smetvrees, Vliegangst, Leedvermaak
Nostalgie, Vermoeidheid, Honger
Dorst, Jeuk, Pijn, Kou, Slaaptekort, Zelfvertrouwen
Moed, Lef, Luiheid, Hebzucht, IJdelheid, Koppigheid, Verlegenheid, Humor
Sarcasme, Empathie, Creativiteit`],

  kunst: ['Kunst, taal & cultuur', `
Antoni Gaudí, Gustave Eiffel
Abstracte kunst
Zelfportret, Karikatuur, Cartoon, Portret, Muurschildering, Mozaïek
Glas-in-lood, Beeldhouwwerk, Keramiek, Origami, Kalligrafie
Aquarel, Olieverf, Palet, Penseel, Canvas, Klei
Kunstgalerie, Tentoonstelling, Vervalsing, Meesterwerk, Straatkunst
Madame Tussauds
De Hobbit
De reis om de wereld in 80 dagen, Gullivers reizen
Roman, Sciencefiction, Autobiografie, Sprookje, Fabel, Gedicht
Luisterboek, E-book, Bestseller, Boekenclub
Hoofdstuk, Cliffhanger, Plottwist, Spoiler, Happy end
Theater, Toneelstuk, Komedie, Pantomime, Marionet, Poppenkast
Decor, Generale repetitie, Auditie, Premiere
Stomme film, Zwart-witfilm, Tekenfilm, Documentaire, Western, Romantische komedie, Horrorfilm, Remake
Trailer, Aftiteling, Ondertiteling, Green screen, Special effects, Bloopers
Oscar, Walk of Fame, Bollywood, Filmfestival van Cannes
Talkshow, Quiz, Soap, Nieuwsuitzending, Sitcom, Talentenjacht
Pirouette, Spagaat, Tapdansen, Streetdance, Stijldansen
Engels, Frans, Duits, Spaans, Italiaans, Portugees, Russisch, Chinees
Japans, Arabisch, Turks, Grieks, Zweeds
Bonjour, Guten Tag, Hola, Ciao, Grazie, Merci, Aloha, Namaste
Hasta la vista, C'est la vie, Carpe diem, Veni vidi vici, Hakuna matata, Bon appétit, À la carte, Happy hour
Spreekwoord, Accent, Dialect, Moedertaal, Vraagteken`],

  werk: ['School, werk & geld', `
Schoolreis, Middelbare school, Universiteit
Spreekbeurt
Aardrijkskunde, Wiskunde, Muziekles, Tekenles, Schoolbel
Lievelingsvak, Pestkop, Boekenwurm, Nerd
Tafel van zeven, Hoofdrekenen, Staartdeling, Dictee, Spelfout, Leesbril, Schoolkrant
Potlood, Vulpen, Balpen, Viltstift, Krijtje, Passer, Rekenmachine, Puntenslijper
Agenda, Paperclip, Nietmachine, Perforator, Plakband, Whiteboard
Kopieerapparaat, Prikbord, Stempel, Lamineermachine
Kantoor, Vergaderzaal, Kantine, Koffieautomaat, Waterkoeler, Lunchpauze
Teambuilding, Videovergadering, Presentatie, Brainstorm, Deadline, Overuren
Curriculum vitae, Motivatiebrief, Proeftijd, Promotie, Collega, Baas
Vakantiedagen, Nachtdienst
Start-up, Fabriek, Lopende band, Veiligheidshelm
Faillissement, Klantenservice
Vakbond, Minimumloon, Werkloosheid, Klokkenluider
Bankrekening, Spaarrekening, Rekeningnummer
Contant geld, Muntstuk, Bankbiljet, Wisselgeld, Euro, Dollar, Britse pond, Yen
Cryptomunt, Goudstaaf, Aandelen
Winst, Verlies, Schulden, Lening, Rente
Factuur, Btw, Erfenis, Testament, Alimentatie
Zakgeld, Bonus, Zwart geld, Witwassen
Omkoping, Verzekering, Sponsor
Winkelcentrum, Supermarkt, Webshop, Marktkraam, Antiekwinkel
Boodschappenlijst, Barcode, Etalage, Kassa, Klantenkaart, Reclamefolder
Impulsaankoop, Winkeldiefstal, Kleine lettertjes`],

  mysterie: ['Misdaad, mythes & mysterie', `
Moord, Diefstal, Ontvoering, Bankoverval, Chantage, Losgeld, Fraude, Oplichter
Seriemoordenaar, Huurmoordenaar, Inbreker, Autodief, Kunstroof, Drugsdealer, Smokkelaar, Stalker
Alibi, Bewijsmateriaal, Verdachte, Dader
Bloedspoor, Moordwapen, Autopsie
Handboeien, Politiehond, Verhoor, Leugendetector, Arrestatie, Huiszoeking, Achtervolging
Rechtbank, Jury, Vonnis, Levenslang
Tralies, Enkelband, Celgenoot, Gevangenisuitbraak
Pistool, Machinegeweer, Dolk, Zwaard, Handgranaat, Dynamiet, Tijdbom
Kruisboog, Bazooka, Pepperspray, Traangas, Gif, Bivakmuts
Bonnie en Clyde, El Chapo
Straatbende
Dubbelspion, Geheime code, Vermomming, Onzichtbare inkt, Geheime gang
Spook, Ouijabord, Bezeten
Kerkhof, Grafsteen, Doodskist, Middernacht, Vloek
Zwarte magie, Toverstaf, Toverspreuk, Toverdrank, Heksenketel, Tovenaar
Steen der Wijzen, Heilige Graal, Schatkaart
Elf, Dwerg, Kabouter, Trol, Reus, Fee
Boeman, Tandenfee, Zandmannetje, Prins op het witte paard, Kikkerprins, Vliegend tapijt, Geest in de fles
Demon, Engel, Duivel
Magere Hein, Beschermengel, Hemel, Hel, Toren van Babel
Zevenmijlslaarzen, Glazen muiltje, Vergiftigde appel, Toverspiegel
Ufo, Marsmannetje, Graancirkel, Buitenaardse ontvoering, Tijdreizen
Spookschip, Spookstad
Einde van de wereld
Telepathie, Helderziende, Zesde zintuig, Bijna-doodervaring, Handlezen
Hoefijzer, Gebroken spiegel, Konijnenpootje, Labyrint
Sekte, Kannibaal`]
};

const CATEGORIEEN = Object.entries(RUW).map(([id, [naam, tekst]]) => ({
  id, naam, woorden: tekst.split(/[,\n]/).map(w => w.trim()).filter(Boolean)
}));
