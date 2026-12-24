// Woordenlijst. Woorden gescheiden door een komma of een nieuwe regel.
// Regels: niets typisch Nederlands of Belgisch (personen, plaatsen, merken, tv, gerechten),
// en geen alledaagse woorden die in Nederland en Vlaanderen verschillen
// (magnetron/microgolf, jam/confituur, zaklamp/pillamp, ...).
const RUW = {
  mensen: ['Bekende mensen', `
Albert Einstein, Isaac Newton, Marie Curie, Charles Darwin, Galileo Galilei, Stephen Hawking, Leonardo da Vinci, Michelangelo
Pablo Picasso, Salvador Dalí, Claude Monet, Frida Kahlo, Andy Warhol, Banksy, Edvard Munch, Gustav Klimt
Napoleon Bonaparte, Julius Caesar, Cleopatra, Alexander de Grote, Dzjengis Khan, Jeanne d'Arc, Christoffel Columbus, Marco Polo
Ferdinand Magellaan, James Cook, Neil Armstrong, Joeri Gagarin, Lodewijk XIV, Marie Antoinette, Hendrik VIII, Koningin Elizabeth II
Koning Charles, Prinses Diana, Prins Harry, Meghan Markle, Kate Middleton, Winston Churchill, Mahatma Gandhi, Nelson Mandela
Martin Luther King, Rosa Parks, Abraham Lincoln, George Washington, John F. Kennedy, Barack Obama, Michelle Obama, Donald Trump
Joe Biden, Bill Clinton, Hillary Clinton, Vladimir Poetin, Volodymyr Zelensky, Angela Merkel, Emmanuel Macron, Margaret Thatcher
Boris Johnson, Silvio Berlusconi, Michail Gorbatsjov, Jozef Stalin, Vladimir Lenin, Karl Marx, Mao Zedong, Fidel Castro
Che Guevara, Kim Jong-un, Dalai Lama, Moeder Teresa, Paus Franciscus, Jezus, Boeddha, Mozes
Socrates, Plato, Aristoteles, Pythagoras, Archimedes, Sigmund Freud, Friedrich Nietzsche, Confucius
William Shakespeare, J.K. Rowling, J.R.R. Tolkien, Agatha Christie, Stephen King, Dan Brown, Roald Dahl, Astrid Lindgren
Hans Christian Andersen, Charles Dickens, Jules Verne, Victor Hugo, Ernest Hemingway, Jane Austen, Homerus, Greta Thunberg
Bill Gates, Steve Jobs, Elon Musk, Mark Zuckerberg, Jeff Bezos, Oprah Winfrey, Gordon Ramsay, Jamie Oliver
David Attenborough, Coco Chanel, Karl Lagerfeld, Kim Kardashian, Kylie Jenner, Paris Hilton, Naomi Campbell, Heidi Klum
Thomas Edison, Nikola Tesla, Alfred Nobel, Alexander Graham Bell, Louis Pasteur, Henry Ford, Walt Disney, Florence Nightingale
Al Capone, Pablo Escobar, Jack the Ripper, Toetanchamon, Keizer Nero, Spartacus, Nostradamus, Raspoetin
Harry Houdini, David Copperfield, MrBeast, Buffalo Bill, Amelia Earhart, Charles Lindbergh, Edgar Allan Poe, Immanuel Kant
Brad Pitt, Angelina Jolie, Leonardo DiCaprio, Tom Cruise, Tom Hanks, Julia Roberts, George Clooney, Johnny Depp
Will Smith, Morgan Freeman, Robert De Niro, Al Pacino, Marlon Brando, Marilyn Monroe, James Dean, Grace Kelly
Charlie Chaplin, Meryl Streep, Nicole Kidman, Scarlett Johansson, Jennifer Lawrence, Jennifer Aniston, Emma Watson, Daniel Craig
Sean Connery, Arnold Schwarzenegger, Sylvester Stallone, Bruce Willis, Jackie Chan, Bruce Lee, Chuck Norris, Dwayne Johnson
Ryan Reynolds, Ryan Gosling, Margot Robbie, Timothée Chalamet, Zendaya, Keanu Reeves, Hugh Grant, Kate Winslet
Jim Carrey, Eddie Murphy, Robin Williams, Rowan Atkinson, Sacha Baron Cohen, Whoopi Goldberg, Danny DeVito, Jack Nicholson
Harrison Ford, Clint Eastwood, Mel Gibson, Hugh Jackman, Sandra Bullock, Cameron Diaz, Anne Hathaway, Natalie Portman
Steven Spielberg, Quentin Tarantino, Alfred Hitchcock, George Lucas, James Cameron, Christopher Nolan, Woody Allen, Tim Burton
Keira Knightley, Penélope Cruz, Antonio Banderas, Javier Bardem, Matt Damon, Ben Affleck, Christian Bale, Heath Ledger
Robert Downey Jr., Chris Hemsworth, Samuel L. Jackson, Denzel Washington, Michael Caine, Anthony Hopkins, Judi Dench, Maggie Smith
Emma Stone, Reese Witherspoon, Sarah Jessica Parker, Drew Barrymore, Demi Moore, Sharon Stone, Uma Thurman, Halle Berry
Ben Stiller, Adam Sandler, Will Ferrell, Steve Carell, Bill Murray, Leslie Nielsen, John Travolta, Patrick Swayze
Daniel Radcliffe, Rupert Grint, Orlando Bloom, Elijah Wood, Ian McKellen, Robert Pattinson, Kristen Stewart, Macaulay Culkin
Pedro Pascal, Cillian Murphy, Benedict Cumberbatch, Idris Elba, Colin Firth, Jude Law, Gwyneth Paltrow, Winona Ryder
Matthew McConaughey, Nicolas Cage, Russell Crowe, Kevin Costner, Richard Gere, Michael Douglas, Jane Fonda, Sophia Loren
Brigitte Bardot, Gérard Depardieu, Louis de Funès, Roberto Benigni, Stan Laurel, Oliver Hardy, Buster Keaton, Greta Garbo
Pamela Anderson, David Hasselhoff, Mr. T, Vin Diesel, Jason Statham, Jason Momoa, Gal Gadot, Megan Fox
Richard Nixon, Ronald Reagan, Franklin D. Roosevelt, George W. Bush, Benjamin Franklin, Kamala Harris, Bernie Sanders, Keir Starmer
Friedrich Merz, Giorgia Meloni, Viktor Orbán, Recep Tayyip Erdogan, Xi Jinping, Benjamin Netanyahu, Saddam Hoessein, Moammar Kadhafi
Osama bin Laden, Charles de Gaulle, Benito Mussolini, Otto von Bismarck, Catharina de Grote, Ivan de Verschrikkelijke, Koningin Victoria, Prins William
Paus Leo XIV, Desmond Tutu, Kofi Annan, Anna Wintour, Giorgio Armani, Yves Saint Laurent, Cindy Crawford
Claudia Schiffer, Gigi Hadid, Tyra Banks, Kendall Jenner, Jimmy Fallon, Simon Cowell, Louis Theroux, Bear Grylls
Steve Irwin, Jane Goodall, Jacques Cousteau, Buzz Aldrin, Roald Amundsen, Ernest Shackleton, Edmund Hillary, David Livingstone
Mark Twain, George Orwell, Oscar Wilde, Leo Tolstoj, Fjodor Dostojevski, Paulo Coelho, Dante, Sint-Franciscus`],

  film: ['Film, tv & verhalen', `
Titanic, Avatar, Jaws, Jurassic Park, Star Wars, Harry Potter, The Lord of the Rings, The Matrix
Inception, Pulp Fiction, The Godfather, Forrest Gump, Gladiator, Braveheart, Rocky, Rambo
Terminator, Alien, Ghostbusters, Back to the Future, Indiana Jones, James Bond, Mission Impossible, Fast & Furious
Pirates of the Caribbean, The Hunger Games, Twilight, Home Alone, Love Actually, Pretty Woman, Dirty Dancing, Grease
Mamma Mia!, The Sound of Music, Mary Poppins, Bridget Jones, Notting Hill, The Notebook, Barbie, Oppenheimer
Fight Club, The Silence of the Lambs, Psycho, The Shining, Saw, Scream, King Kong, Godzilla
E.T., Men in Black, Top Gun, Die Hard, Joker, Parasite, La La Land, Dune
The Wolf of Wall Street, Ocean's Eleven, Borat, The Hangover, Shrek, Toy Story, Finding Nemo, Frozen
The Lion King, Cars, Ratatouille, Up, Wall-E, Inside Out, Monsters Inc., The Incredibles
Ice Age, Madagascar, Kung Fu Panda, Minions, Bambi, Dombo, Aladdin, Belle en het Beest
De Kleine Zeemeermin, Jungle Book, Vaiana, Mulan, Pocahontas, Tarzan, Lady en de Vagebond, 101 Dalmatiërs
Game of Thrones, Breaking Bad, Friends, The Office, Stranger Things, Squid Game, La Casa de Papel, Peaky Blinders
The Crown, Bridgerton, Grey's Anatomy, Desperate Housewives, Sex and the City, Prison Break, Lost, Dexter
The Walking Dead, The Sopranos, The Simpsons, South Park, Family Guy, SpongeBob SquarePants, Pokémon, Dragon Ball
Scooby-Doo, The Flintstones, Tom en Jerry, Bugs Bunny, Mickey Mouse, Donald Duck, Goofy, Dagobert Duck
Popeye, Garfield, Snoopy, De Pink Panther, Asterix en Obelix, De Muppets, Elmo, Teletubbies
Peppa Pig, Paw Patrol, Bob de Bouwer, Barbapapa, Calimero, Winnie de Poeh, Paddington, Pippi Langkous
Baywatch, The A-Team, Knight Rider, MacGyver, Columbo, Miami Vice, Dallas, The Bold and the Beautiful
Mr. Bean, Doctor Who, Downton Abbey, Fawlty Towers, How I Met Your Mother, The Big Bang Theory, Black Mirror, Emily in Paris
Batman, Superman, Spider-Man, Wonder Woman, The Hulk, Iron Man, Captain America, Thor
Wolverine, Deadpool, Black Panther, Catwoman, The Avengers, Darth Vader, Yoda, Luke Skywalker
Chewbacca, R2-D2, Gandalf, Gollum, Frodo, Voldemort, Hermelien, Perkamentus
Sherlock Holmes, Dracula, Frankenstein, Robin Hood, Zorro, Koning Arthur, Merlijn, De drie musketiers
Roodkapje, Assepoester, Sneeuwwitje, Doornroosje, Hans en Grietje, Repelsteeltje, Klein Duimpje, De Gelaarsde Kat
Rapunzel, Pinokkio, Peter Pan, Tinkelbel, Kapitein Haak, Alice in Wonderland, De Tovenaar van Oz, De Kleine Prins
De drie biggetjes, Het lelijke eendje, Aladdins wonderlamp, Ali Baba, Romeo en Julia, Hamlet, Don Quichot, Robinson Crusoe
Moby Dick, Oliver Twist, De Da Vinci Code, Fifty Shades of Grey, Sjakie en de chocoladefabriek, Matilda, Mowgli, Quasimodo
Hannibal Lecter, Homer Simpson, Bart Simpson, Walter White, Jon Snow, Tony Montana, Jack Sparrow, Katniss Everdeen
Casablanca, Citizen Kane, Gone with the Wind, Singin' in the Rain, Ben-Hur, The Truman Show, The Green Mile
The Shawshank Redemption, Schindler's List, Saving Private Ryan, Apocalypse Now, Full Metal Jacket, Platoon, Dunkirk, Interstellar
Blade Runner, Predator, Independence Day, Armageddon, Gravity, The Martian, Planet of the Apes, Mad Max
Trainspotting, Snatch, Scarface, Goodfellas, Kill Bill, Reservoir Dogs, Django Unchained, John Wick
The Exorcist, Chucky, Freddy Krueger, It, Paranormal Activity, The Blair Witch Project, The Birds
A Star Is Born, Moulin Rouge, The Greatest Showman, Les Misérables, Cats, West Side Story, Billy Elliot
Flashdance, Footloose, Sister Act, Mrs. Doubtfire, Jumanji, Hook, The Mask, Ace Ventura
Dumb and Dumber, American Pie, Johnny English, Life of Brian, Austin Powers, The Naked Gun, Night at the Museum, Zoolander
The Devil Wears Prada, Legally Blonde, Mean Girls, Clueless, Four Weddings and a Funeral, Sleepless in Seattle, Dirty Harry, Amélie
Intouchables, La vita è bella, Slumdog Millionaire, Life of Pi, The Social Network, Spotlight, Green Book, Black Swan
Encanto, Coco, Zootropolis, Big Hero 6, De Aristokatten
Despicable Me, How to Train Your Dragon, Trolls, Happy Feet, Chicken Run, Wallace & Gromit, Shaun het Schaap
Seinfeld, Cheers, Frasier, Modern Family, Two and a Half Men, The Nanny, The Golden Girls, Married with Children
Chernobyl, The Queen's Gambit, Wednesday, The Witcher, The Last of Us, House of the Dragon, Westworld, True Detective
Narcos, Homeland, 24, ER, House, CSI, Law & Order, The X-Files
Twin Peaks, Mad Men, Succession, Better Call Saul, The White Lotus, Ted Lasso, Euphoria, Gossip Girl
Beverly Hills 90210, Gilmore Girls, Glee, Buffy, Charmed, The Vampire Diaries, Riverdale, Outlander
Star Trek, Mr. Spock, ALF, Lassie, Flipper, Skippy, Black Beauty
Inspector Gadget, Teenage Mutant Ninja Turtles, Power Rangers, He-Man, My Neighbor Totoro, Naruto, Sailor Moon
Tweety, Road Runner, Speedy Gonzales, Daffy Duck, Yogi Bear, Woody Woodpecker, Minnie Mouse, Pluto (hond)
Obi-Wan Kenobi, Prinses Leia, Han Solo, Baby Yoda, Sauron, Legolas, Hagrid, Sneep
Miss Marple, Jekyll en Hyde, Kapitein Nemo, Phileas Fogg, Scrooge, Willy Wonka, De Grinch, Kapitein Achab
De prinses op de erwt, De nieuwe kleren van de keizer, De wolf en de zeven geitjes, De rattenvanger van Hamelen, Goudlokje, Blauwbaard, Vrouw Holle
Sinbad de Zeeman, De schildpad en de haas, Dr. Watson, Moriarty, Lara Croft, Ken, Dobby`],

  muziek: ['Muziek', `
Michael Jackson, Madonna, Elvis Presley, The Beatles, The Rolling Stones, Queen, ABBA, David Bowie
Freddie Mercury, John Lennon, Paul McCartney, Mick Jagger, Elton John, Prince, Whitney Houston, Tina Turner
Bob Marley, Bob Dylan, Jimi Hendrix, Janis Joplin, Jim Morrison, Kurt Cobain, Amy Winehouse, Adele
Beyoncé, Jay-Z, Rihanna, Lady Gaga, Katy Perry, Taylor Swift, Ed Sheeran, Justin Bieber
Bruno Mars, Billie Eilish, Harry Styles, Dua Lipa, Ariana Grande, Miley Cyrus, Selena Gomez, Olivia Rodrigo
Britney Spears, Christina Aguilera, Shakira, Jennifer Lopez, Mariah Carey, Céline Dion, Cher, Kylie Minogue
Robbie Williams, George Michael, Phil Collins, Sting, Rod Stewart, Bruce Springsteen, Bryan Adams, Bon Jovi
Eminem, Snoop Dogg, 50 Cent, Kanye West, Drake, Tupac, Dr. Dre, Kendrick Lamar
The Weeknd, Pharrell Williams, Post Malone, Bad Bunny, Rosalía, Sam Smith, Lewis Capaldi, Hozier
David Guetta, Avicii, Daft Punk, Calvin Harris, Swedish House Mafia, Skrillex, Moby, Fatboy Slim
Coldplay, U2, Metallica, AC/DC, Guns N' Roses, Nirvana, Pink Floyd, Led Zeppelin
Linkin Park, Green Day, Red Hot Chili Peppers, Foo Fighters, Rammstein, Kiss, Iron Maiden, Deep Purple
Radiohead, Oasis, Blur, Muse, Arctic Monkeys, The Killers, Imagine Dragons, Maroon 5
Spice Girls, Backstreet Boys, One Direction, Take That, Destiny's Child, The Black Eyed Peas, BTS, Blackpink
Bee Gees, Boney M., Village People, Earth Wind & Fire, Fleetwood Mac, The Police, Dire Straits, Simon & Garfunkel
Frank Sinatra, Louis Armstrong, Ray Charles, Stevie Wonder, Aretha Franklin, Nina Simone, Johnny Cash, Dolly Parton
Édith Piaf, Charles Aznavour, Luciano Pavarotti, Andrea Bocelli, Julio Iglesias, Eros Ramazzotti, Ludovico Einaudi, Hans Zimmer
Mozart, Beethoven, Bach, Vivaldi, Chopin, Tsjaikovski, Verdi, Wagner
Bohemian Rhapsody, Imagine, Thriller, Billie Jean, Dancing Queen, Wonderwall, Smells Like Teen Spirit, Hotel California
Stairway to Heaven, Purple Rain, Gangnam Style, Macarena, Despacito, YMCA, Last Christmas, Jingle Bells
Stille Nacht, Happy Birthday, We Will Rock You, Sweet Caroline, Let It Go, Baby Shark, Candle in the Wind, My Way
Piano, Viool, Cello, Dwarsfluit, Trompet, Saxofoon, Harp, Accordeon
Drumstel, Elektrische gitaar, Ukelele, Triangel, Doedelzak, Didgeridoo, Panfluit, Xylofoon
Tamboerijn, Trombone, Mondharmonica, Banjo, Orgel, Contrabas, Karaoke, Songfestival
Opera, Musical, Ballet, Tango, Salsa, Flamenco, Wals, Breakdance
Reggae, Jazz, Blues, Techno, Heavy metal, Hiphop, Gospel, Countrymuziek
Dirigent, Koor, Refrein, Kampvuurlied, Luchtgitaar, Playbacken, Jukebox, Discobal
Tom Jones, Cliff Richard, Leonard Cohen, Neil Young, Paul Simon, Joe Cocker, Eric Clapton, Barry White
Lionel Richie, Diana Ross, Marvin Gaye, James Brown, Donna Summer, Gloria Gaynor, Chaka Khan, Grace Jones
Annie Lennox, Kate Bush, Cyndi Lauper, Bonnie Tyler, Sinéad O'Connor, Alanis Morissette, Norah Jones, Dido
Pink, Gwen Stefani, Avril Lavigne, Kelly Clarkson, Alicia Keys, Nelly Furtado, Usher, Justin Timberlake
Pitbull, Enrique Iglesias, Ricky Martin, Marc Anthony, Luis Fonsi, Daddy Yankee, Karol G, Manu Chao
Doja Cat, SZA, Cardi B, Nicki Minaj, Megan Thee Stallion, Travis Scott, Lil Wayne, Missy Elliott
Sabrina Carpenter, Chappell Roan, Charli XCX, Lana Del Rey, Lorde, Sia, Ellie Goulding, Jessie J
Shawn Mendes, James Blunt, James Arthur, George Ezra, Tom Odell, Passenger, Damien Rice
Deadmau5, Marshmello, Martin Solveig, Bob Sinclar, Robin Schulz, Kygo, The Chemical Brothers
The Prodigy, Kraftwerk, Depeche Mode, Pet Shop Boys, Duran Duran, Eurythmics, The Cure, Joy Division
Aerosmith, Scorpions, Black Sabbath, Motörhead, Van Morrison, ZZ Top, Status Quo, Genesis
The Doors, The Who, The Beach Boys, The Kinks, The Eagles, Creedence Clearwater Revival, Supertramp, Toto
R.E.M., The Cranberries, Pearl Jam, Gorillaz, Franz Ferdinand, Kings of Leon, The White Stripes
Mumford & Sons, Snow Patrol, Keane, OneRepublic, The Script, Paramore, Måneskin, Evanescence
Roxette, Ace of Base, A-ha, Aqua, Modern Talking, Europe, Wham!, Boyzone
Jacques Offenbach, Schubert, Debussy, Händel, Haydn, Puccini, Strauss, Rossini
Maria Callas, Plácido Domingo, José Carreras, Yo-Yo Ma, Miles Davis, Duke Ellington, Ella Fitzgerald, Billie Holiday
Waka Waka, Barbie Girl, Wannabe, Mambo No. 5, Blue (Da Ba Dee), The Ketchup Song, Lambada, Livin' la Vida Loca
Viva la Vida, Rolling in the Deep, Shape of You, Poker Face, Single Ladies, Umbrella, Bad Romance, Firework
Sweet Child O' Mine, Smoke on the Water, Eye of the Tiger, The Final Countdown, Livin' on a Prayer, Highway to Hell, Paint It Black, Seven Nation Army
Yesterday, Hey Jude, Let It Be, Yellow Submarine, Hallelujah, No Woman No Cry, Redemption Song
Für Elise, De vier jaargetijden, Het Zwanenmeer, De Toverfluit, Carmen, Ode an die Freude, Bolero
Tuba, Klarinet, Fagot, Hobo, Hoorn, Klavecimbel, Sitar, Luit
Bongo, Castagnetten, Gong, Keyboard, Synthesizer, Basgitaar, Mandoline, Cimbalen
Notenbalk, Bladmuziek, Metronoom, Microfoon, Versterker, Koptelefoon, Vinyl, Oorwurm
Discjockey, Meezinger, Slaapliedje, Volkslied, Serenade, Duet, Strijkkwartet, Fanfare
Woodstock, Glastonbury, Coachella, Moshpit, Crowdsurfen, Toegift, Festivalbandje, Grammy
Rock-'n-roll, Punk, Disco, Soul, Funk, R&B, Trance
Cancan, Line dance, Polka, Foxtrot, Quickstep, Limbo, Paaldansen, Buikdansen`],

  sport: ['Sport & spel', `
Lionel Messi, Cristiano Ronaldo, Diego Maradona, Pelé, Zinedine Zidane, David Beckham, Neymar, Kylian Mbappé
Ronaldinho, Zlatan Ibrahimovic, Erling Haaland, Franz Beckenbauer, Gianluigi Buffon, Luka Modric, Mohamed Salah, Wayne Rooney
Lamine Yamal, José Mourinho, Pep Guardiola, Jürgen Klopp, Alex Ferguson, Carlo Ancelotti, Thierry Henry, Robert Lewandowski
Roger Federer, Rafael Nadal, Novak Djokovic, Serena Williams, Andre Agassi, Björn Borg, Carlos Alcaraz, Maria Sjarapova
Michael Jordan, LeBron James, Kobe Bryant, Shaquille O'Neal, Muhammad Ali, Mike Tyson, Conor McGregor, Hulk Hogan
Usain Bolt, Carl Lewis, Michael Phelps, Simone Biles, Nadia Comaneci, Jesse Owens, Tiger Woods, Tom Brady
Michael Schumacher, Lewis Hamilton, Ayrton Senna, Niki Lauda, Fernando Alonso, Sebastian Vettel, Charles Leclerc, Valentino Rossi
Lance Armstrong, Chris Froome, Tadej Pogacar, Garri Kasparov, Magnus Carlsen, Tony Hawk, Luke Littler, Magic Johnson
Real Madrid, FC Barcelona, Manchester United, Liverpool, Chelsea, Arsenal, Manchester City, Bayern München
Borussia Dortmund, Juventus, AC Milan, Inter Milaan, Paris Saint-Germain, Chicago Bulls, Los Angeles Lakers, New York Yankees
Olympische Spelen, Paralympics, WK voetbal, Champions League, Super Bowl, Wimbledon, Roland Garros, Tour de France
Giro d'Italia, Formule 1, Grand Prix van Monaco, Marathon, Triatlon, Tienkamp, Ironman, NBA
Voetbal, Tennis, Basketbal, Volleybal, Handbal, Hockey, IJshockey, Rugby
American football, Honkbal, Cricket, Golf, Badminton, Squash, Tafeltennis, Padel
Boksen, Judo, Karate, Taekwondo, Sumoworstelen, Schermen, Kickboksen, Boogschieten
Zwemmen, Schoonspringen, Vrije slag, Waterpolo, Roeien, Kanoën, Zeilen, Surfen
Windsurfen, Kitesurfen, Waterskiën, Diepzeeduiken, Snorkelen, Raften, Bungeejumpen, Parachutespringen
Skiën, Snowboarden, Langlaufen, Schansspringen, Bobslee, Curling, Kunstschaatsen, Biatlon
Hoogspringen, Verspringen, Sprinten, Kogelstoten, Speerwerpen, Discuswerpen, Hordelopen, Estafette
Turnen, Trampoline, Gewichtheffen, Fitness, Yoga, Pilates, Zumba, CrossFit
Paardrijden, Dressuur, Rodeo, Polo, Mountainbiken, BMX, Skateboarden, Rolschaatsen
Muurklimmen, Bergbeklimmen, Darten, Bowling, Snooker, Biljart, Minigolf, Paintball
Buitenspel, Penalty, Hattrick, Rode kaart, Eigen doelpunt, Hoekschop, Verlenging, VAR
Hole-in-one, Knock-out, Slam dunk, Matchpoint, Tiebreak, Ace, Home run, Strike
Gele trui, Gouden medaille, Podium, Wereldrecord, Olympische vlam, Startschot, Fotofinish, Doping
Monopoly, Scrabble, Schaken, Schaakmat, Backgammon, Cluedo, Risk, Jenga
Twister, Pictionary, Uno, Poker, Blackjack, Roulette, Bingo, Domino
Sudoku, Kruiswoordraadsel, Rubiks kubus, Yahtzee, Catan, Tetris, Super Mario, Pac-Man
Minecraft, Fortnite, FIFA, Call of Duty, Grand Theft Auto, Mario Kart, The Sims, Candy Crush
Zelda, Sonic, Angry Birds, Wii Sports, Tamagotchi, Verstoppertje, Touwtrekken, Zaklopen
Vinícius Júnior, Jude Bellingham, Kevin Keegan, Steven Gerrard, Frank Lampard, Harry Kane, Karim Benzema
Antoine Griezmann, Andrés Iniesta, Xavi, Sergio Ramos, Iker Casillas, Manuel Neuer, Toni Kroos, Thomas Müller
Francesco Totti, Paolo Maldini, Andrea Pirlo, Roberto Baggio, Didier Drogba, Samuel Eto'o, Roberto Carlos, Kaká
George Best, Eric Cantona, Alan Shearer, Peter Schmeichel, Michel Platini, Gerd Müller, Lev Jasjin, Luis Suárez
Andy Murray, Boris Becker, Steffi Graf, John McEnroe, Martina Navratilova, Jannik Sinner, Venus Williams, Iga Swiatek
Stephen Curry, Kevin Durant, Scottie Pippen, Dennis Rodman, Babe Ruth, Wayne Gretzky, Sugar Ray Leonard, Rocky Marciano
Floyd Mayweather, Tyson Fury, George Foreman, Joe Frazier, John Cena, The Undertaker, Mark Spitz, Ian Thorpe
Alain Prost, Kimi Räikkönen, Lando Norris, Mick Doohan, Marc Márquez, Sébastien Loeb, Toto Wolff, Enzo Ferrari
Miguel Indurain, Bernard Hinault, Marco Pantani, Alberto Contador, Mark Cavendish, Peter Sagan, Jonas Vingegaard, Bradley Wiggins
Rory McIlroy, Phil Taylor, Ronnie O'Sullivan, Kelly Slater, Shaun White, Lindsey Vonn, Alberto Tomba, Bobby Fischer
Atlético Madrid, Tottenham Hotspur, Newcastle United, Aston Villa, Everton, Leeds United, Celtic, Rangers
AS Roma, SSC Napoli, FC Porto, Benfica, Galatasaray, Olympique Marseille, Boca Juniors, Inter Miami
Golden State Warriors, Boston Celtics, Dallas Cowboys, New England Patriots, Harlem Globetrotters, All Blacks, Dakar Rally, 24 uur van Le Mans
Europa League, Premier League, La Liga, Bundesliga, Serie A, Ballon d'Or, Copa América
US Open, Australian Open, Davis Cup, Ryder Cup, Masters in Augusta, Indy 500, Stanley Cup
Camp Nou, Old Trafford, Wembley, Anfield, Maracanã, Silverstone, Monza, Alpe d'Huez
Snelwandelen, Veldlopen, Tienduizend meter, Honderd meter sprint, Hamerslingeren, Vijfkamp, Aqua-aerobics
Schoolslag, Vlinderslag, Rugslag, Borstcrawl, Freediven, Wildwaterkanoën, Suppen, Wakeboarden
Touwklimmen, Parkour, Boulderen, Abseilen, Paragliden, Deltavliegen, Basejumpen, Ziplinen
Karten, Rally, Motorcross, Dragrace, Baanwielrennen, Tijdrit, Massasprint, Spinning
Rolstoelbasketbal, Beachvolleybal, Zaalvoetbal, Softbal, Lacrosse, Croquet, Jeu de boules, Frisbee
Armworstelen, Worstelen, Jiujitsu, Kungfu, Capoeira, Thaiboksen, Aikido, Kendo
Vrije trap, Omhaal, Kopbal, Schwalbe, Gele kaart, Blessuretijd, Reservebank, Aanvoerdersband
Volley, Backhand, Smash, Birdie, Hole, Driepunter, Dribbelen, Touchdown
Scheidsrechter, Lijnrechter, Trainer, Supporter, Hooligan, Cheerleader, Mascotte, Wave
Opwarming, Spierpijn, Stretchen, Push-up, Sit-up, Squat, Planken, Personal trainer
Dumbbell, Loopband, Hometrainer, Stopwatch, Fluitje, Scheenbeschermers, Bokshandschoen, Springtouw
Stratego, Mastermind, Vier op een rij, Memory, Mikado, Trivial Pursuit, Dungeons & Dragons
Dammen, Mahjong, Solitaire, Bridge, Canasta
Mens erger je niet, Galgje, Weerwolven, Escaperoom, Lasergamen, Flipperkast, Tafelvoetbal
Donkey Kong, Pong, Space Invaders, Assassin's Creed, League of Legends, World of Warcraft, Roblox, Among Us
Counter-Strike, Halo, God of War, Animal Crossing, Guitar Hero, Just Dance, Pokémon Go, Wordle
Hinkelen, Stoelendans, Ezeltje prik, Blindemannetje, Steen papier schaar, Hoelahoepen`],

  plaatsen: ['Landen & plaatsen', `
Parijs, Londen, Berlijn, Rome, Madrid, Barcelona, Lissabon, Wenen
Praag, Boedapest, Athene, Istanbul, Moskou, Sint-Petersburg, Kopenhagen, Stockholm
Oslo, Helsinki, Reykjavik, Dublin, Edinburgh, Venetië, Florence, Milaan
Napels, Pisa, Verona, Monaco, Nice, Cannes, Marseille, Bordeaux
München, Hamburg, Keulen, Zürich, Genève, Sevilla, Porto, Dubrovnik
Warschau, Krakau, Boekarest, Oxford, Manchester, New York, Los Angeles, San Francisco
Las Vegas, Miami, Chicago, Washington, Boston, New Orleans, Seattle, Dallas (stad)
Rio de Janeiro, Buenos Aires, Mexico-Stad, Havana, Tokio, Kyoto, Peking, Shanghai
Hongkong, Singapore, Bangkok, Dubai, Mumbai, New Delhi, Jeruzalem, Mekka
Caïro, Marrakesh, Kaapstad, Nairobi, Sydney, Melbourne, Timboektoe, Tsjernobyl
Frankrijk, Duitsland, Italië, Spanje, Portugal, Griekenland, Turkije, Zwitserland
Oostenrijk, Polen, Hongarije, Kroatië, Zweden, Noorwegen, Denemarken, Finland
IJsland, Ierland, Schotland, Rusland, Oekraïne, Roemenië, Bulgarije, Malta
Cyprus, Liechtenstein, San Marino, Vaticaanstad, Verenigde Staten, Canada, Mexico, Brazilië
Argentinië, Chili, Peru, Colombia, Cuba, Jamaica, Costa Rica, Panama
China, Japan, India, Thailand, Vietnam, Indonesië, Noord-Korea, Zuid-Korea
Mongolië, Nepal, Afghanistan, Iran, Irak, Israël, Saoedi-Arabië, Qatar
Egypte, Marokko, Tunesië, Zuid-Afrika, Kenia, Nigeria, Ethiopië, Madagaskar
Australië, Nieuw-Zeeland, Groenland, Antarctica, Tibet, Siberië, Lapland, Transsylvanië
Toscane, Sicilië, Sardinië, Corsica, Provence, Bretagne, Normandië, Beieren
Andalusië, Catalonië, Tenerife, Mallorca, Ibiza, Kreta, Santorini, Bali
Hawaï, Texas, Californië, Florida, Alaska, Bahama's, Malediven, Seychellen
Zanzibar, Galapagoseilanden, Paaseiland, Fiji, Tasmanië, Alcatraz, Manhattan, Hollywood
Eiffeltoren, Louvre, Notre-Dame, Arc de Triomphe, Champs-Élysées, Versailles, Mont Saint-Michel, Disneyland
Big Ben, Tower Bridge, Buckingham Palace, London Eye, Stonehenge, Loch Ness, Colosseum, Trevifontein
Toren van Pisa, Sixtijnse Kapel, Pompeï, Canal Grande, Sagrada Família, Alhambra, Acropolis, Brandenburger Tor
Vrijheidsbeeld, Empire State Building, Times Square, Central Park, Golden Gate Bridge, Witte Huis, Mount Rushmore, Grand Canyon
Niagarawatervallen, Yellowstone, Route 66, Silicon Valley, Wall Street, Cape Canaveral, Area 51, Bermudadriehoek
Machu Picchu, Chichén Itzá, Christusbeeld in Rio, Copacabana, Piramide van Cheops, Sfinx, Petra, Taj Mahal
Chinese Muur, Verboden Stad, Angkor Wat, Burj Khalifa, Klaagmuur, Rode Plein, Kremlin, Opera van Sydney
Mount Everest, Kilimanjaro, Mont Blanc, Matterhorn, Vesuvius, Etna, Fuji, Himalaya
Alpen, Pyreneeën, Andes, Rocky Mountains, Sahara, Amazonewoud, Great Barrier Reef, Uluru
Nijl, Amazone, Donau, Seine, Theems, Ganges, Mississippi, Dode Zee
Middellandse Zee, Rode Zee, Zwarte Zee, Stille Oceaan, Atlantische Oceaan, Panamakanaal, Suezkanaal, Kanaaltunnel
Noordpool, Zuidpool, Evenaar, Gibraltar, Côte d'Azur, Gardameer, Balkan, Scandinavië
Bilbao, Valencia, Granada, Málaga, Santiago de Compostela, Palma, Lyon, Toulouse
Straatsburg, Lourdes, Avignon, Saint-Tropez, Reims, Bologna, Turijn, Palermo
Bari, Siena, Bergamo, Frankfurt, Stuttgart, Düsseldorf, Dresden, Leipzig
Neurenberg, Hannover, Salzburg, Innsbruck, Bazel, Bern, Davos, Zermatt
Göteborg, Malmö, Bergen (Noorwegen), Tromsø, Tallinn, Riga, Vilnius, Kiev
Odessa, Minsk, Sofia, Belgrado, Sarajevo, Zagreb, Ljubljana, Bratislava
Thessaloniki, Ankara, Antalya, Birmingham, Glasgow, Belfast, Bristol, Cambridge
Brighton, Philadelphia, Houston, Atlanta, Detroit, Denver, San Diego
Orlando, Nashville, Memphis, Salt Lake City, Honolulu, Toronto, Vancouver, Montréal
Québec, Cancún, Acapulco, Bogotá, Lima, Cusco, Santiago, Montevideo
São Paulo, Brasília, La Paz, Quito, Caracas, Osaka, Seoul
Pyongyang, Taipei, Hanoi, Ho Chi Minhstad, Phuket, Manilla, Kuala Lumpur, Kathmandu
Kabul, Bagdad, Teheran, Beiroet, Damascus, Tel Aviv, Bethlehem, Abu Dhabi
Doha, Riyad, Fez, Tunis, Tripoli, Alexandrië, Luxor
Johannesburg, Dakar, Lagos, Addis Abeba, Perth, Brisbane, Auckland, Wellington
Estland, Letland, Litouwen, Wit-Rusland, Moldavië, Servië, Bosnië, Montenegro
Albanië, Noord-Macedonië, Kosovo, Slovenië, Slowakije, Tsjechië, Andorra, Wales
Engeland, Noord-Ierland, Bolivia, Ecuador, Venezuela, Uruguay, Paraguay, Guatemala
Honduras, El Salvador, Nicaragua, Belize, Haïti, Dominicaanse Republiek, Puerto Rico, Trinidad en Tobago
Pakistan, Bangladesh, Sri Lanka, Myanmar, Cambodja, Laos, Maleisië, Filipijnen
Taiwan, Kazachstan, Oezbekistan, Georgië, Armenië, Azerbeidzjan, Syrië, Libanon
Jordanië, Jemen, Oman, Koeweit, Bahrein, Algerije, Libië, Soedan
Senegal, Mali, Ghana, Ivoorkust, Kameroen, Oeganda, Tanzania, Zambia
Zimbabwe, Botswana, Namibië, Mozambique, Angola, Somalië, Gambia, Kaapverdië
Papoea-Nieuw-Guinea, Tonga, Samoa, Tahiti, Bora Bora, Mauritius, Réunion, Barbados
Lombardije, Umbrië, Dolomieten, Zwarte Woud, Algarve, Azoren, Madeira
Canarische Eilanden, Lanzarote, Gran Canaria, Fuerteventura, Rhodos, Kos, Corfu, Mykonos
Capri, Elba, Lampedusa, Falklandeilanden, Kaaimaneilanden, Bermuda, Sint-Helena, Borneo
Sumatra, Java, Lombok, Okinawa, Patagonië, Vuurland, Kaap Hoorn, Kaap de Goede Hoop
Brooklyn, Broadway, Beverly Hills, Venice Beach, Malibu, Miami Beach
Chinatown, Montmartre, Sacré-Coeur, Centre Pompidou, La Défense, Quartier Latin
Pantheon, Forum Romanum, Spaanse Trappen, San Marcoplein, Rialtobrug, Dom van Florence, Ponte Vecchio, Cinque Terre
Hadrian's Wall, Piccadilly Circus, Trafalgar Square, Hyde Park, Abbey Road, Downing Street 10, Tower of London, Harrods
Checkpoint Charlie, Reichstag, Neuschwanstein, Dom van Keulen, Karelsbrug, Parthenon, Hagia Sophia
Blauwe Moskee, Grote Bazaar, Cappadocië, Pamukkale, Camp David, Pentagon, Capitool, Fort Knox
Hoover Dam, Death Valley, Monument Valley, Yosemite, Sugarloaf, Titicacameer, Nazcalijnen
Terracottaleger, Tempel van Zeus, Borobudur, Serengeti, Krugerpark, Victoriawatervallen, Kalahari
Mont Ventoux, Stromboli, Popocatépetl, Krakatau, K2, Aconcagua, Tafelberg, Ararat
Wolga, Loire, Rhône, Tigris, Eufraat, Mekong, Orinoco, Colorado
Comomeer, Meer van Genève, Bodenmeer, Baikalmeer, Victoriameer, Kaspische Zee, Oostzee, Adriatische Zee
Egeïsche Zee, Caribische Zee, Indische Oceaan, Noordelijke IJszee, Bosporus, Beringstraat, Straat van Hormuz, Marianentrog`],

  kennis: ['Geschiedenis & wetenschap', `
Eerste Wereldoorlog, Tweede Wereldoorlog, Koude Oorlog, Franse Revolutie, Industriële Revolutie, Val van de Berlijnse Muur, D-Day, Pearl Harbor
Hiroshima, Watergate, Brexit, Maanlanding, Russische Revolutie, Vietnamoorlog, Amerikaanse Burgeroorlog, Honderdjarige Oorlog
Middeleeuwen, Renaissance, Prehistorie, Steentijd, IJstijd, Romeinse Rijk, Oude Egypte, Ottomaanse Rijk
Kruistochten, Zwarte Dood, Spaanse griep, Inquisitie, Heksenverbranding, Slavernij, Apartheid, Guillotine
Paard van Troje, Atlantis, Rosettasteen, Dode Zeerollen, Tien Geboden, Ark van Noach, Adam en Eva, Laatste Avondmaal
Mona Lisa, De Denker, David van Michelangelo, De Schreeuw, Zijderoute, Goudkoorts, Wilde Westen, Drooglegging
Viking, Ridder, Samoerai, Ninja, Farao, Gladiatorengevecht, Piraat, Musketier
Azteken, Maya's, Inca's, Neanderthaler, Kelten, Mummie, Hiërogliefen, Romeinse cijfers
Zeus, Poseidon, Hades, Aphrodite, Hercules, Achilles, Odysseus, Medusa
Cupido, Icarus, Minotaurus, Cycloop, Odin, Anubis, Pegasus, Trojaanse Oorlog
Verenigde Naties, NAVO, Europese Unie, Rode Kruis, Unicef, Greenpeace, FBI, CIA
KGB, Interpol, Maffia, Nobelprijs, Geneefse Conventie, Ku Klux Klan, Vrijmetselaars, Tempeliers
Democratie, Dictatuur, Communisme, Kapitalisme, Monarchie, Referendum, Staatsgreep, Grondwet
Christendom, Islam, Jodendom, Hindoeïsme, Boeddhisme, Bijbel, Koran, Ramadan
Zwaartekracht, Relativiteitstheorie, Evolutietheorie, Oerknal, Zwart gat, Lichtsnelheid, Kernenergie, Atoombom
Zonnestelsel, Mercurius, Venus, Mars, Jupiter, Saturnus, Neptunus, Pluto
Melkweg, Sterrenbeeld, Grote Beer, Komeet, Meteoriet, Vallende ster, Zonsverduistering, Volle maan
Ruimtestation ISS, Spaceshuttle, Apollo 11, Sputnik, NASA, Satelliet, Astronaut, Telescoop
DNA, Chromosoom, Bacterie, Virus, Antibiotica, Penicilline, Vaccinatie, Kloon
Fotosynthese, Osmose, Molecule, Atoom, Elektron, Periodiek systeem, Zuurstof, Waterstof
Helium, Koolstofdioxide, IJzer, Goud, Kwikzilver, Uranium, Stikstof, Diamant
Stelling van Pythagoras, Pi, Wortel van negen, Priemgetal, Procent, Driehoek, Parallellogram, Oneindigheid
Broeikaseffect, Ozonlaag, Klimaatverandering, El Niño, Schaal van Richter, Celsius, Fahrenheit, Eb en vloed
Skelet, Schedel, Ruggengraat, Hersenen, Longen, Lever, Nieren, Blindedarm
Bloedgroep, Hartslag, Hormonen, Adrenaline, Spijsvertering, Netvlies, Trommelvlies, Adamsappel
Boekdrukkunst, Stoommachine, Gloeilamp, Buskruit, Kompas, Microscoop, Thermometer, Röntgenfoto
Placebo, Hypnose, Diabetes, Migraine, Slaapwandelen, Kleurenblind, Dyslexie, Allergie
Alfabet, Morse, Braille, Latijn, Esperanto, Gebarentaal, Palindroom, Hashtag
Slag bij Stalingrad, Cubacrisis, Marshallplan, Arabische Lente, 11 september, Golfoorlog
Boston Tea Party, Bestorming van de Bastille, Magna Carta, Volkerenbond, Beurskrach van 1929
Tsaar, Shogun, Sultan, Kalief, Keizerrijk, Kolonisatie, Ontdekkingsreiziger, Kaperbrief
Bronstijd, IJzertijd, Barok, Verlichting, Romantiek, Oude Grieken, Feodalisme, Hunnen
Attila de Hun, Koning Midas, Koning Salomo, David en Goliath, Kaïn en Abel, Judas, Maria Magdalena, Johannes de Doper
Grafkelder, Catacomben, Aquaduct, Amfitheater, Obelisk, Sarcofaag, Harnas, Katapult
Schandpaal, Galg, Brandstapel, Duel, Ridderorde, Toernooi, Slotgracht, Kerker
Apollo, Artemis, Athena, Hermes, Dionysus, Prometheus, Sisyphus, Narcissus
Pandora's doos, Orakel van Delphi, Cerberus, Sirene, Centaur, Nimf, Loki, Walhalla
Amnesty International, Artsen zonder Grenzen, WNF, IMF, Wereldbank, MI6, Mossad
Vetorecht, Verkiezingen, Coalitie, Oppositie, Senaat, Ambassade, Censuur, Propaganda
Burgeroorlog, Vredesverdrag, Wapenstilstand, Embargo, Vluchteling, Globalisering, Inflatie, Recessie
Emancipatie, Feminisme, Anarchie, Socialisme, Liberalisme, Populisme, Mensenrechten, Demonstratie
Sabbat, Bar mitswa, Kerstmis, Hemelvaart, Pinksteren, Suikerfeest, Diwali, Chanoeka
Torah, Reïncarnatie, Karma, Nirwana, Zen, Yin en yang, Pelgrimstocht, Biecht
Kwantummechanica, Snaartheorie, Entropie, Wrijving, Magnetisme, Statische elektriciteit, Kettingreactie, Kernfusie
Donkere materie, Supernova, Lichtjaar, Asteroïde, Planetoïdengordel, Uranus, Poolster, Maansverduistering
Marsrover, SpaceX, Hubble, Lancering, Gewichtloosheid, Ruimtepak, Buitenaards leven, Laika
Evolutie, Natuurlijke selectie, Mutatie, Gen, Stamcel, Ecosysteem, Voedselketen, Biodiversiteit
Zuur, Base, Zout, Katalysator, Destillatie, Legering, Isotoop, Radioactiviteit
Aluminium, Koper, Zilver, Platina, Lood, Titanium, Zwavel, Lithium
Breuk, Deling, Gemiddelde, Statistiek, Algebra, Vierkantswortel, Cirkel, Kubus
Piramide, Zeshoek, Symmetrie, Coördinaten, Kansberekening, Fibonacci, Gulden snede, Logaritme
Kilometer, Mijl, Liter, Ton, Knoop (snelheid), Decibel, Volt, Joule
Ampère, Kilowattuur, Calorie, Karaat, Pixel, Terabyte, Hectare
Tijdzone, Schrikkeljaar, Zonnewende, Equinox, Lengtegraad, Breedtegraad, Tektonische platen, Continent
Fossiele brandstof, Aardgas, Steenkool, Windenergie, Waterkracht, Getijdencentrale, Zure regen, CO2-uitstoot
Telegraaf, Radio, Transistor, Laser, Radar, Sonar, Dynamo, Verbrandingsmotor
Turing-test, Enigma-machine, Algoritme, Binaire code, Zwarte doos, Periscoop, Zonnewijzer, Zandloper
Psychologie, Archeologie, Filosofie, Astronomie, Geologie, Biologie, Scheikunde, Economie
Paradox, Hypothese, Experiment, Reageerbuis, Petrischaal, Laboratorium, Uitvinding, Patent
Klinker, Medeklinker, Werkwoord, Bijvoeglijk naamwoord, Synoniem, Metafoor, Uitroepteken, Puntkomma
Metamorfose, Winterslaap, Bestuiving, Instinct, Camouflage, Parasiet, Symbiose`],

  eten: ['Eten & drinken', `
Pizza, Spaghetti, Lasagne, Ravioli, Risotto, Tiramisu, Carpaccio, Pesto
Mozzarella, Parmezaan, Mascarpone, Ciabatta, Bruschetta, Focaccia, Gnocchi, Panna cotta
Sushi, Sashimi, Wasabi, Ramen, Tempura, Sojasaus, Eetstokjes, Gelukskoekje
Loempia, Dimsum, Pekingeend, Pad thai, Curry, Naanbrood, Kroepoek, Tofu
Taco, Burrito, Nacho's, Guacamole, Quesadilla, Tortilla, Chili con carne, Fajita
Paella, Tapas, Gazpacho, Chorizo, Sangria, Churros, Tzatziki, Moussaka
Gyros, Feta, Kebab, Falafel, Hummus, Couscous, Baklava, Tajine
Hamburger, Hotdog, Cheeseburger, Kipnuggets, Popcorn, Chips, Ketchup, Mosterd
Croissant, Stokbrood, Quiche, Crème brûlée, Macaron, Ratatouille (gerecht), Bouillabaisse, Fondue
Raclette, Camembert, Roquefort, Brie, Foie gras, Escargots, Kikkerbilletjes, Crêpe
Wiener schnitzel, Bratwurst, Zuurkool, Apfelstrudel, Sachertorte, Goulash, Fish-and-chips, Haggis
Pannenkoek, Omelet, Spiegelei, Roerei, Cornflakes, Muesli, Havermout, Yoghurt
Brownie, Cheesecake, Muffin, Donut, Cupcake, Appeltaart, Bruidstaart, Verjaardagstaart
Vanille-ijs, Milkshake, Suikerspin, Kauwgom, Lolly, Marsepein, Karamel, Marshmallow
Banaan, Aardbei, Framboos, Kers, Citroen, Limoen, Sinaasappel, Ananas
Mango, Kokosnoot, Watermeloen, Avocado, Granaatappel, Kiwi, Perzik, Peer
Druif, Rozijn, Vijg, Dadel, Abrikoos, Passievrucht, Papaja, Lychee
Tomaat, Komkommer, Wortel, Broccoli, Bloemkool, Aubergine, Courgette, Paprika
Spinazie, Asperge, Artisjok, Champignon, Truffel, Radijs, Rode biet, Pompoen
Zoete aardappel, Rode peper, Gember, Kaneel, Kurkuma, Saffraan, Basilicum, Peterselie
Olijfolie, Azijn, Mayonaise, Honing, Ahornsiroop, Boter, Peper en zout, Tabasco
Zalm, Tonijn, Kreeft, Garnaal, Oester, Inktvisringen, Kaviaar, Sardines
Biefstuk, Kalkoen, T-bonesteak, Gerookte zalm, Barbecue, Buffet, Picknick, Michelinster
Champagne, Prosecco, Rode wijn, Whisky, Wodka, Tequila, Rum, Gin-tonic
Mojito, Piña colada, Cosmopolitan, Margarita, Bloody Mary, Aperol Spritz, Sambuca, Limoncello
Espresso, Cappuccino, Latte macchiato, Irish coffee, Groene thee, Warme chocolademelk, Limonade, Smoothie
Tomatensoep, Uiensoep, Caesarsalade, Sandwich, Bagel, Pindakaas, Walnoot, Amandel
Cashewnoot, Pistache, Zonnebloempitten, Rijst, Mais, Linzen, Kikkererwten, Quinoa
Bolognesesaus, Carbonara, Tortellini, Cannelloni, Penne, Macaroni, Tagliatelle, Pizza Margherita
Calzone, Prosciutto, Salami, Gorgonzola, Ricotta, Antipasti, Saltimbocca, Osso buco
Minestrone, Gelato, Cannoli, Affogato, Amaretto, Grappa, Chianti, Balsamico
Miso, Teriyaki, Edamame, Gyoza, Udon, Sake, Bubbletea, Matcha
Nasi goreng, Saté, Sambal, Rendang, Kokosmelk, Citroengras
Tikka masala, Samosa, Tandoori, Lassi, Mangochutney, Papadum, Dal, Vindaloo
Kimchi, Bibimbap, Pho, Bao bun, Wok, Zoetzure saus, Vissaus
Enchilada, Salsasaus, Jalapeño, Zure room, Tequila Sunrise, Empanada, Ceviche, Chimichurri
Shoarma, Tahin, Halloumi, Baba ganoush, Tabouleh, Dolma, Ayran, Turkse koffie
Ouzo, Souvlaki, Griekse salade, Olijven, Retsina, Ajvar, Cevapcici, Borsjt
Blini, Pierogi, Strudel, Braadworst, Currysaus, Pretzel, Schwarzwalder kirschtaart, Glühwein
Coq au vin, Boeuf bourguignon, Cassoulet, Tarte tatin, Mousse au chocolat, Soufflé, Éclair, Profiterole
Salade niçoise, Confit de canard, Crème fraîche, Bearnaisesaus, Aioli
Shepherd's pie, Yorkshire pudding, Scones, Afternoon tea, Roastbeef, Porridge, Gin, Guinness
Pulled pork, Spareribs, Chicken wings, Coleslaw, Mac and cheese, Clubsandwich, Cookie, Pecantaart
Applecrumble, Bananensplit, Sorbet, Softijs, Waterijsje, Slagroomtaart, Red velvet cake
Carrotcake, Meringue, Biscuit, Peperkoeken huisje, Chocoladefontein, Truffels
Toffee, Nougat, Fudge, Winegums, Energiereep, Rijstwafel, Crackers
Volkorenbrood, Zuurdesem, Pitabrood, Toast, French toast, Eggs Benedict
Zachtgekookt ei, Eiersalade, Bacon, Worst, Lamskotelet, Gehakt, Kipfilet
Eendenborst, Hertenbiefstuk, Steak tartare, Entrecote, Tournedos, Vitello tonnato, Paté
Kabeljauw, Forel, Makreel, Ansjovis, Zeebaars, Sint-jakobsschelp, Calamares, Vissoep
Ui, Aardappel, Aardappelpuree, Radicchio, Rucola, IJsbergsla, Venkel, Selderij
Rode kool, Paksoi, Zeewier, Sojabonen, Kidneybonen, Taugé, Maiskolf, Augurk
Nectarine, Mandarijn, Grapefruit, Meloen, Blauwe bes, Braam, Cranberry, Pruim
Dragonfruit, Sterfruit, Rabarber, Fruitsalade, Appelmoes, Appelsap, Citroensap
Rozemarijn, Tijm, Oregano, Dille, Munt, Koriander, Laurier, Bieslook
Nootmuskaat, Kruidnagel, Kardemom, Steranijs, Komijn, Chilipoeder, Zeezout, Vanillestokje
Hazelnoot, Paranoot, Pijnboompitten, Pinda's, Lijnzaad, Sesamzaad, Bouillonblokje
Marinade, Vinaigrette, Bechamelsaus, Barbecuesaus, Pepersaus, Paddenstoelensaus, Truffelolie, Maizena
Suiker, Bloem, Gist, Bakpoeder, Gelatine, Rijstazijn, Zoetstof, Room
Cola, Tonic, Gemberbier, IJsthee, Kombucha, Energiedrank, Tomatensap, Sojamelk
Havermelk, Kamillethee, Earl Grey, Americano, Ristretto, Flat white, IJskoffie, Instantkoffie
Cognac, Port, Sherry, Martini, Campari, Baileys, Jägermeister, Absint
Daiquiri, Long Island iced tea, Cuba libre, Negroni, Moscow mule, Caipirinha, Bellini, Mimosa
Tasting menu, Fooi, Voorgerecht, Dessert, Brunch, Foodtruck, Drive-in, Afhaalmaaltijd
Koksmuts, Menukaart, Doggybag, Fusionkeuken, Vegan, Glutenvrij, Lactose-intolerant, Vasten`],

  natuur: ['Dieren & natuur', `
Olifant, Giraf, Leeuw, Tijger, Zebra, Neushoorn, Nijlpaard, Krokodil
Luipaard, Jachtluipaard, Panter, Hyena, Gorilla, Chimpansee, Orang-oetan, Baviaan
Kameel, Dromedaris, Lama, Alpaca, Kangoeroe, Koala, Wombat, Vogelbekdier
Reuzenpanda, IJsbeer, Grizzlybeer, Wasbeer, Wolf, Vos, Lynx, Coyote
Eland, Rendier, Hert, Everzwijn, Bizon, Buffel, Antilope, Gnoe
Luiaard, Miereneter, Gordeldier, Stokstaartje, Stinkdier, Bever, Otter, Das
Egel, Eekhoorn, Mol, Vleermuis, Konijn, Cavia, Hamster, Chinchilla
Blauwe vinvis, Orka, Dolfijn, Walrus, Zeehond, Witte haai, Hamerhaai, Rog
Octopus, Kwal, Zeepaardje, Zeester, Goudvis, Piranha, Kogelvis, Paling
Clownvis, Zwaardvis, Heremietkreeft, Krab, Schildpad, Kikker, Salamander, Axolotl
Kameleon, Leguaan, Gekko, Komodovaraan, Cobra, Ratelslang, Boa constrictor, Anaconda
Adelaar, Uil, Valk, Gier, Papegaai, Kaketoe, Toekan, Kolibrie
Pinguïn, Flamingo, Pelikaan, Struisvogel, Pauw, Zwaan, Ooievaar, Specht
Meeuw, Duif, Raaf, Ekster, Zwaluw, Koekoek, Haan, Dodo
Bij, Wesp, Hommel, Mug, Vlinder, Libel, Sprinkhaan, Krekel
Lieveheersbeestje, Kakkerlak, Mier, Bidsprinkhaan, Schorpioen, Vogelspin, Zwarte weduwe, Duizendpoot
Regenworm, Slak, Teek, Vlo, Rups, Vuurvliegje, Mestkever, Termiet
Paard, Pony, Ezel, Koe, Stier, Schaap, Geit, Varken
Labrador, Duitse herder, Poedel, Chihuahua, Golden retriever, Teckel, Husky, Bulldog
Siamese kat, Eenhoorn, Draak, Feniks, Zeemeermin, Monster van Loch Ness, Yeti, Bigfoot
Tyrannosaurus rex, Triceratops, Mammoet, Sabeltandtijger, Pterodactylus, Velociraptor, Fossiel, Uitgestorven
Roos, Zonnebloem, Madeliefje, Paardenbloem, Orchidee, Klaproos, Lavendel, Lelie
Cactus, Bamboe, Klimop, Brandnetel, Klavertjevier, Paddenstoel, Vleesetende plant, Bonsai
Eik, Kerstboom, Palmboom, Wilg, Berk, Kastanje, Sequoia, Baobab
Vulkaan, Aardbeving, Tsunami, Orkaan, Tornado, Lawine, Overstroming, Bosbrand
Regenboog, Bliksem, Donder, Hagel, Mist, Noorderlicht, Zonsondergang, Zandstorm
Waterval, Gletsjer, IJsberg, Woestijn, Oase, Jungle, Savanne, Moeras
Geiser, Grot, Druipsteen, Lagune, Koraalrif, Fjord, Drijfzand, Getijden
Rode panda, Ringstaartmaki, Gibbon, Mandril, Bonobo, Doodshoofdaapje, Neusaap
Poema, Ocelot, Sneeuwluipaard, Caracal, Dingo, Jakhals, Poolvos
Tasmaanse duivel, Opossum, Wallaby, Emoe, Kiwi (vogel), Kasuaris, Stekelvarken, Fret
Hermelijn, Marter, Wezel, Nerts, Muskusrat, Capibara, Lemming, Marmot
Haas, Rat, Muis, Woelrat, Veelvraat, Zeeotter, Zeeleeuw, Zeekoe
Narwal, Potvis, Bultrug, Beloega, Bruinvis, Walvishaai, Tijgerhaai, Barracuda
Sidderaal, Manta, Pijlstaartrog, Steur, Karper, Snoek, Haring, Maanvis
Inktvis, Zee-egel, Anemoon, Mossel, Zeekomkommer, Plankton, Krill, Langoest
Pad, Kikkervisje, Pijlgifkikker, Hagedis, Alligator, Kaaiman, Adder, Python
Mamba, Reuzenschildpad, Zeeschildpad, Condor, Zeearend, Buizerd, Havik, Sperwer
Kerkuil, Oehoe, Merel, Mus, Roodborstje, Koolmees, Nachtegaal, Leeuwerik
Kraai, Kauw, Spreeuw, Vink, Kwikstaart, IJsvogel, Winterkoninkje, Zwarte zwaan
Eend, Gans, Kip, Kuiken, Fazant, Kwartel, Reiger, Kraanvogel
Albatros, Papegaaiduiker, Aalscholver, Kanarie, Parkiet, Ara, Paradijsvogel, Lepelaar
Oorworm, Pissebed, Wandelende tak, Waterjuffer, Kruisspin, Tarantula, Hooiwagen, Zilvervisje
Bladluis, Mot, Houtworm, Tseetseevlieg, Fruitvlieg, Bijenkoningin, Cocon, Mierenhoop
Ree, Gazelle, Impala, Waterbuffel, Jak, Kariboe, Steenbok, Berggeit
Muilezel, Veulen, Lam, Biggetje, Kalf, Hengst, Merrie, Ram
Dalmatiër, Rottweiler, Dobermann, Boxer, Beagle, Cockerspaniël, Jack Russell, Greyhound
Sint-bernard, Pitbull (hond), Yorkshireterriër, Shiba inu, Corgi, Bordercollie, Straathond, Puppy
Perzische kat, Maine Coon, Kitten, Kater (dier), Zwarte kat, Naaktkat
Brontosaurus, Stegosaurus, Oermens, Diplodocus, Griffioen, Hydra, Weerwolf, Kraken
Narcis, Hyacint, Krokus, Sneeuwklokje, Hortensia, Pioenroos, Anjer
Viooltje, Geranium, Iris, Jasmijn, Magnolia, Lotusbloem, Vergeet-mij-nietje, Edelweiss
Aloë vera, Varen, Mos, Distel, Riet, Waterlelie, Onkruid, Maretak
Hulst, Beuk, Esdoorn, Den, Spar, Populier, Plataan, Linde
Treurwilg, Olijfboom, Eucalyptus, Mangrove, Kokospalm, Eikel, Dennenappel
Vliegenzwam, Cantharel, Jaarringen, Boomstronk, Boomschors, Hars, Bladgroen, Wortels
Onweer, Donderwolk, Motregen, Stortbui, IJzel, Sneeuwstorm, Hittegolf, Droogte
Windhoos, Moesson, Passaat, Windstil, Dauw, Rijp, Smog, Luchtdruk
Lente, Zomer, Herfst, Winter, Zonsopgang, Schemering, Middernachtzon, Poolnacht
Lava, Magma, Krater, Basalt, Marmer, Graniet, Krijt
Klif, Duin, Baai, Schiereiland, Eiland, Atol, Vallei, Ravijn
Kloof, Hoogvlakte, Toendra, Steppe, Regenwoud, Kreek, Rivierdelta, Bron
Eilandengroep, Zandbank, Vloedgolf, Branding, Zeewater, Parelmoer, Barnsteen, Edelsteen
Robijn, Smaragd, Saffier, Opaal, Amethist, Turkoois, Kwarts, Jade`],

  merken: ['Merken & technologie', `
Coca-Cola, Pepsi, Fanta, Sprite, Red Bull, Nespresso, Starbucks, McDonald's
Burger King, KFC, Subway, Domino's, Pizza Hut, Ben & Jerry's, Häagen-Dazs, Magnum
Nutella, Oreo, Snickers, Twix, KitKat, Toblerone, M&M's, Kinder Surprise
Pringles, Tic Tac, Haribo, Ferrero Rocher, Mentos, Skittles, Barilla, Kellogg's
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
ChatGPT, Siri, Alexa, PlayStation, Nintendo, Game Boy, Xbox, Atari
LEGO, Playmobil, Transformers, Hot Wheels, Furby, Play-Doh, My Little Pony, Hello Kitty
IKEA, Lidl, Aldi, FedEx, DHL, Lonely Planet, Vogue, National Geographic
Gillette, Nivea, L'Oréal, Colgate, Durex, Tupperware, Swiffer, Dyson
Post-it, Tipp-Ex, Moleskine, Polaroid, GoPro, Canon, Kodak, Leica
Visa, MasterCard, American Express, CNN, BBC, MTV, Playboy, Cirque du Soleil
Wifi, Bluetooth, USB-stick, Wachtwoord, QR-code, Emoji, Selfie, Podcast
Drone, 3D-printer, Virtual reality, Kunstmatige intelligentie, Robot, Hologram, Zelfrijdende auto, Zonnepaneel
Hacker, Computervirus, Spam, Cookies, Influencer, Livestream, Screenshot, Vliegtuigmodus
Walkman, Cassettebandje, Videorecorder, Diskette, Cd-speler, Platenspeler, Fax, Typemachine
Telefooncel, Muismat, Toetsenbord, Printer, Laptop, Batterij, Stekker, Afstandsbediening
7UP, Dr Pepper, Schweppes, Evian, San Pellegrino, Lipton, Nescafé, Lavazza
Illy, Monster Energy, Gatorade, Capri-Sun, Jack Daniel's, Johnnie Walker, Bacardi, Smirnoff
Absolut Vodka, Moët & Chandon, Corona, Budweiser, Carlsberg, Captain Morgan, Havana Club, Aperol
Bounty, Milky Way, Milka, Lindt, After Eight, Smarties, Reese's
Chupa Chups, Wrigley, Doritos, Cheetos, Lay's, Ritz, Philadelphia (kaas), Babybel
La Vache qui rit, Danone, Activia, Heinz, Maggi, Knorr, Uncle Ben's, Quaker
Taco Bell, Dunkin' Donuts, Five Guys, Hard Rock Cafe, Planet Hollywood, Wagamama, Nando's, Krispy Kreme
Asics, New Balance, Under Armour, Fila, Kappa, Champion, Speedo, Patagonia (merk)
The North Face, Timberland, Dr. Martens, UGG, Havaianas, Jimmy Choo, Louboutin, Balenciaga
Burberry, Fendi, Armani, Hugo Boss, Diesel, Guess, Michael Kors, Abercrombie & Fitch
Mango (winkel), Uniqlo, Shein, Bershka, Benetton, Desigual, Superdry, Supreme
Wonderbra, Calzedonia, Decathlon, Foot Locker, Sephora, The Body Shop, Lush
Casio, Omega, Seiko, Fossil, Samsonite, Eastpak, Oakley
Ford, Chevrolet, Cadillac, Hummer, Chrysler, Dodge, Buick, Pontiac
Honda, Nissan, Mazda, Mitsubishi, Suzuki, Subaru, Hyundai, Kia
Lexus, Opel, Seat, Skoda, Saab, Alfa Romeo, Maserati, Bugatti
McLaren, Lotus, Trabant, Dacia, BYD, Rivian, Volkswagenbusje, Fiat Panda
Yamaha, Kawasaki, Ducati, Piaggio, Bianchi, Shimano, Brompton, Caterpillar
John Deere, Pirelli, Bridgestone, Goodyear, Hertz, Eurostar, TGV
Orient Express, easyJet, Emirates, British Airways, Air France, Lufthansa, Qantas, Hilton
Marriott, Ritz-Carlton, Club Med, FlixBus, Tripadvisor, Trivago, Expedia
MacBook, iPod, Apple Watch, iMac, App Store, iCloud, Android, Google Translate
Google Earth, Street View, Gmail, Outlook, Microsoft Teams, Word, Paint, Photoshop
Hotmail, Yahoo, Myspace, MSN Messenger, Reddit, Twitch, Discord, Telegram
Signal, FaceTime, BeReal, Threads, Vine, Tumblr, Quora, Wikileaks
HBO, Prime Video, Apple TV, Paramount, Warner Bros., Universal Studios, Pixar, DreamWorks
Metro-Goldwyn-Mayer, Marvel, DC Comics, Discovery Channel, Eurosport, ESPN, Fox News, Al Jazeera
The New York Times, The Guardian, Le Monde, The Economist, Time Magazine, Forbes, Cosmopolitan (blad), Elle
Intel, IBM, HP, Dell, Lenovo, Acer, Asus, Logitech
Sony, Panasonic, LG, Toshiba, Siemens, Bosch, Miele, Whirlpool
Bose, Sonos, JBL, Beats, Marshall, Fender, Gibson, Steinway
Nikon, Olympus, Garmin, Fitbit, Kindle, Motorola, Ericsson, Xiaomi
OpenAI, Gemini, Copilot, Nvidia, Neuralink, Starlink, Oculus, Boston Dynamics
Sega, Commodore 64, Nintendo Switch, Steam, Electronic Arts, Ubisoft, Meccano, K'nex
Duplo, Lego Technic, Fisher-Price, Hasbro, Mattel, Nerf, Beyblade, Bratz
Polly Pocket, Care Bears, Sylvanian Families, Tamiya, Ravensburger, Crayola, Labubu
Ariel, Persil, Dettol, Vanish, Cif, Scotch-Brite
Dove, Axe, Old Spice, Head & Shoulders, Pantene, Garnier, Maybelline, Lancôme
Clinique, Estée Lauder, MAC, Chanel No. 5, Oral-B, Listerine, Sensodyne, Pampers
Tampax, Kleenex, Viagra, Aspirine, Botox, Vicks, Compeed
Bic, Stabilo, Pritt, Faber-Castell, Parker, Pelikan, Swiss Army Knife, Zippo
Marlboro, Camel, Duracell, Energizer, Black & Decker, Makita, Kärcher, Stihl
WD-40, Ducttape, Tefal, Le Creuset, Weber, Thermomix, KitchenAid, Bialetti
Walmart, Costco, Toys "R" Us, Target, Etsy, Vinted, Temu
Kickstarter, Revolut, Western Union, Goldman Sachs, Nasdaq, Dow Jones, Ethereum, Dogecoin`],

  leven: ['Dagelijks leven', `
Paraplu, Tandenborstel, Schaar, Hamer, Schroevendraaier, Zaag, Ladder, Kruiwagen
Stofzuiger, Wasmachine, Strijkijzer, Koelkast, Broodrooster, Blender, Koekenpan, Vergiet
Kurkentrekker, Blikopener, Notenkraker, Theelepel, Champagneglas, Servet, Kaasrasp, Deegrol
Bed, Hangmat, Schommelstoel, Boekenkast, Spiegel, Kroonluchter, Wekker, Kaars
Trap, Lift, Roltrap, Balkon, Kelder, Zolder, Open haard, Deurbel
Sleutelbos, Portemonnee, Rugzak, Koffer, Verrekijker, Vergrootglas, Zakmes, Horloge
Bikini, Pyjama, Sjaal, Riem, Kostuum, Trouwjurk, Sneakers, Hoge hakken
Zonnebril, Oorbellen, Piercing, Tatoeage, Snor, Baard, Pruik, Lippenstift
Nagellak, Parfum, Mascara, Scheermes, Shampoo, Kam, Bubbelbad, Sauna
Brandweerman, Politieagent, Tandarts, Chirurg, Dierenarts, Piloot, Stewardess, Buschauffeur
Kapper, Bakker, Slager, Kok, Ober, Tuinman, Loodgieter, Elektricien
Architect, Rechter, Detective, Spion, Journalist, Fotograaf, Boer, Visser
Clown, Goochelaar, Acrobaat, Buikspreker, Stand-upcomedian, Stuntman, Model, Babysitter
Fiets, Motorfiets, Tram, Metro, Hogesnelheidstrein, Taxi, Vrachtwagen, Caravan
Camper, Limousine, Helikopter, Straaljager, Zeppelin, Luchtballon, Zweefvliegtuig, Raket
Onderzeeër, Cruiseschip, Zeilboot, Gondel, Vlot, Kano, Veerboot, Vuurtoren
Tractor, Hijskraan, Ambulance, Brandweerwagen, Step, Segway, Tandem, Kinderwagen
Luchthaven, Paspoort, Handbagage, Jetlag, Douane, Boardingpass, Tolweg, Zebrapad
Bruiloft, Huwelijksreis, Verjaardag, Begrafenis, Vrijgezellenfeest, Babyshower, Verloving, Echtscheiding
Kerstman, Halloween, Valentijnsdag, Oudejaarsavond, Vuurwerk, Carnaval, Pasen, 1 april
Black Friday, Vrijdag de dertiende, Adventskalender, Kerstbal, Champagnekurk, Confetti, Surpriseparty, Goede voornemens
Circus, Kermis, Reuzenrad, Dierentuin, Pretpark, Bioscoop, Museum, Bibliotheek
Casino, Discotheek, Strand, Zandkasteel, Zwembad, Speeltuin, Glijbaan, Kampvuur
Kamperen, Tent, Slaapzak, Rondreis, Safari, Skivakantie, All-inclusive, Souvenir
Ziekenhuis, Gevangenis, Kerk, Moskee, Tempel, Klooster, Kasteel, Wolkenkrabber
Rolstoel, Krukken, Gipsverband, Stethoscoop, Verkoudheid, Hooikoorts, Hik, Kater
Huiswerk, Schoolbord, Examen, Spijbelen, Zomervakantie, Diploma, Spiekbriefje, Klassenfoto
Sollicitatiegesprek, Vergadering, Ontslag, Pensioen, Staking, Loonsverhoging, Thuiswerken, Burn-out
Verliefdheid, Jaloezie, Heimwee, Hoogtevrees, Claustrofobie, Nachtmerrie, Déjà vu, Slappe lach
Snurken, Niezen, Gapen, Fluisteren, Kietelen, Blozen, Zoenen, Knipogen
Duimzuigen, Nagelbijten, Handstand, Koprol, Moonwalk, Radslag, High five, Kniebuiging
Tweeling, Schoonmoeder, Puber, Opa en oma, Buurman, Vegetariër, Astroloog, Miljonair
Horoscoop, Tarotkaarten, Glazen bol, Voodoopop, Spookhuis, Vampier, Zombie, Heks
Loterij, Jackpot, Spaarvarken, Schatkist, Belasting, Hypotheek, Veiling, Rommelmarkt
Bril, Contactlenzen, Gehoorapparaat, Wandelstok, Sleutelhanger, Aansteker, Lucifer, Asbak
Regenton, Verlengsnoer, Lamp, Discolamp, Kerstverlichting, Lichtschakelaar, Rookmelder, Brandblusser
Alarm, Hangslot, Kluis, Beveiligingscamera, Schrikdraad, Valkuil, Muizenval, Vliegenmepper
Touw, Ketting, Haak, Spijker, Schroef, Bout, Boormachine, Waterpas
Verfkwast, Verfroller, Lijm, Nietpistool, Beitel, Vijl, Bijl, Gereedschapskist
Ansichtkaart, Postzegel, Envelop, Pakketje, Liefdesbrief, Uitnodiging, Dagboek, Visitekaartje
Krant, Tijdschrift, Stripverhaal, Kookboek, Woordenboek, Encyclopedie, Atlas, Reisgids
Kalender, Fotoalbum, Knuffelbeer, Pop, Poppenhuis, Hobbelpaard, Knikker, Jojo
Tol, Vlieger, Ballon, Zeepbel, Waterpistool, Boemerang, Speelgoedtrein
Eerste kus, Blind date, Ruzie, Huwelijksaanzoek, Bruidsjonker, Bruidsboeket, Getuige, Schoonvader
Stiefmoeder, Peuter, Baby, Grootmoeder, Nicht, Achterneef, Enig kind, Adoptie
Zwangerschap, Bevalling, Geboortekaartje, Echo, Couveuse, Wiegje, Borstvoeding, Babyfoon
Naamgenoot, Dubbelganger, Kluizenaar, Dakloze, Bedelaar, Toerist, Vrijwilliger, Emigrant
Optimist, Pessimist, Perfectionist, Workaholic, Betweter, Bangerik, Dagdromer, Roddelaar
Ochtendmens, Nachtbraker, Slaapkop, Snoepkous, Levensgenieter, Waaghals, Pechvogel, Buitenbeentje
Ochtendhumeur, Winkelen, Koopjesjacht, Uitverkoop, Garantie, Kortingscode, Cadeaubon
Wachtrij, Wachtkamer, Roddel, Geheim, Leugen, Belofte, Weddenschap, Practical joke
Mop, Woordspeling, Tongbreker, Raadsel, Complottheorie, Bijgeloof, Toeval
Stilte, Eenzaamheid, Geluk, Pech, Vrijheid, Eerlijkheid, Geduld, Nieuwsgierigheid
Applaus, Staande ovatie, Handtekening, Vingerafdruk, Handdruk, Duim omhoog, Middelvinger, Kushandje
Omhelzing, Schouderklopje, Buiging, Salueren, Rode loper, Eretribune
Benzine, Diesel (brandstof), Laadpaal, Vuilniswagen, Flitspaal, Bouwput, Steiger, Betonmolen
Straatmuzikant, Levend standbeeld, Graffiti, Flashmob, Zwerfvuil, Straatlantaarn`],

  beroepen: ['Beroepen', `
Advocaat, Notaris, Boekhouder, Bankier, Bankdirecteur, Belastingadviseur, Beurshandelaar, Verzekeringsagent
Huisarts, Psychiater, Psycholoog, Verpleegkundige, Vroedvrouw, Apotheker, Oogarts, Kinderarts
Cardioloog, Hersenchirurg, Plastisch chirurg, Patholoog-anatoom, Radioloog, Anesthesist, Logopedist, Diëtist
Leraar, Schooldirecteur, Professor, Bibliothecaris, Rij-instructeur, Zwemleraar, Yogaleraar
Burgemeester, Minister, President, Premier, Diplomaat, Koning, Ambassadeur, Lobbyist
Soldaat, Generaal, Kapitein, Matroos, Duikbootkapitein, Scherpschutter, Huurling, Commando
Lijfwacht, Portier, Bewaker, Cipier, Rechercheur, Privédetective, Geheim agent, Douanier
Timmerman, Metselaar, Schilder, Dakdekker, Stratenmaker, Lasser, Glazenwasser, Schoorsteenveger
Meubelmaker, Slotenmaker, Klokkenmaker, Schoenmaker, Kleermaker, Goudsmid, Edelsmid, Pottenbakker
Glasblazer, Smid, Mijnwerker, Houthakker, Boswachter, Jager, Herder, Imker
Melkveehouder, Wijnboer, Bloemist, Hovenier, Dierenverzorger, Dierentemmer, Paardenfluisteraar, Hondentrimmer
Kunstenaar, Beeldhouwer, Schrijver, Dichter, Tekstschrijver, Vertaler, Tolk, Uitgever
Acteur, Regisseur, Cameraman, Filmproducent, Scenarist, Danser, Choreograaf, Operazanger
Pianist, Drummer, Rapper, Componist, Presentator, Nieuwslezer, Radiomaker
Cabaretier, Entertainer, Vuurspuwer, Jongleur, Koorddanser, Degenslikker, Waarzegger, Hypnotiseur
Barman, Barista, Sommelier, Pizzabakker, Banketbakker, Afwasser, Restauranteigenaar, Cateraar
Schoonmaker, Vuilnisman, Postbode, Koerier, Pizzakoerier, Verhuizer, Magazijnier, Heftruckchauffeur
Machinist, Treinconducteur, Taxichauffeur, Luchtverkeersleider, Purser, Loods, Straaljagerpiloot
Automonteur, Sloper, Kraanmachinist, Ingenieur, Landmeter, Stedenbouwkundige, Interieurontwerper, Binnenhuisarchitect
Programmeur, Webdesigner, Systeembeheerder, Data-analist, Gameontwikkelaar, Ethisch hacker, YouTuber, Vlogger
Wetenschapper, Archeoloog, Bioloog, Astronoom, Wiskundige, Scheikundige, Paleontoloog, Meteoroloog
Priester, Paus, Monnik, Non, Imam, Rabbijn, Bisschop, Missionaris
Secretaresse, Receptionist, Directeur, Manager, Stagiair, Conciërge, Vakbondsleider, Consultant
Verkoper, Kassamedewerker, Etaleur, Personal shopper, Antiquair, Veilingmeester, Autoverkoper, Telefoonverkoper
Visagist, Nagelstylist, Barbier, Tatoeëerder, Modeontwerper, Topmodel, Pedicure, Masseur
Badmeester, Strandwacht, Skileraar, Reisleider, Gids, Berggids, Duikinstructeur, Hotelmanager
Profvoetballer, Wielrenner, Jockey, Autocoureur, Bokser, Sumoworstelaar, Stierenvechter, Bodybuilder
Doodgraver, Beul, Nar, Schildknaap, Hofdame, Butler, Kamermeisje
Au pair, Weddingplanner, Paparazzo, Ghostwriter, Stemacteur, Undercoveragent, Proefpersoon, Zakkenroller
Fruitplukker, Krantenjongen, Straatveger, Parkeerwachter, Scheepsbouwer, Vuurtorenwachter, Bommenexpert`],

  lichaam: ['Lichaam & gezondheid', `
Voorhoofd, Wenkbrauw, Wimper, Ooglid, Pupil, Oorlel, Neusgat, Wang
Kin, Kaak, Lip, Tong, Tand, Kies, Tandvlees
Keel, Nek, Schouder, Oksel, Elleboog, Pols, Vuist, Duim
Wijsvinger, Ringvinger, Vingernagel, Handpalm, Borstkas, Navel, Buik
Heup, Bil, Dij, Knie, Knieschijf, Scheenbeen, Kuit, Enkel
Hiel, Voetzool, Grote teen, Achillespees, Sleutelbeen, Ribbenkast, Schouderblad, Bekken
Hart, Maag, Darmen, Alvleesklier, Milt, Galblaas, Blaas, Schildklier
Amandelen, Stembanden, Luchtpijp, Slokdarm, Middenrif, Ader, Slagader, Zenuw
Spier, Biceps, Sixpack, Triceps, Hamstring, Gewricht, Kraakbeen, Beenmerg
Huid, Porie, Zweet, Traan, Speeksel, Snot, Oorsmeer, Kippenvel
Sproeten, Moedervlek, Litteken, Rimpel, Puistje, Mee-eter, Eelt
Blaar, Wrat, Blauwe plek, Schaafwond, Splinter, Insectenbeet, Zonnesteek, Zonnebrand
Haarwortel, Hoofdroos, Haaruitval, Krullen, Paardenstaart, Vlecht, Dreadlocks, Hanenkam
Kale kop, Stoppelbaard, Bakkebaarden, Borsthaar, Okselhaar, Permanent, Highlights, Grijze haren
Griep, Koorts, Hoest, Keelpijn, Loopneus, Hoofdpijn, Buikpijn, Rugpijn
Tandpijn, Oorontsteking, Longontsteking, Bronchitis, Astma, Hyperventilatie, Flauwvallen, Duizeligheid
Misselijkheid, Wagenziek, Zeeziek, Voedselvergiftiging, Diarree, Verstopping, Maagzuur, Brandend maagzuur
Waterpokken, Mazelen, Rodehond, Kinkhoest, Tetanus, Malaria, Cholera, Pest
Quarantaine, Epidemie, Pandemie, Besmetting, Incubatietijd, Immuunsysteem
Eczeem, Psoriasis, Netelroos, Notenallergie, Coeliakie, Reuma, Artrose
Hernia, Whiplash, Hersenschudding, Botbreuk, Verstuikte enkel, Tenniselleboog, Muisarm, Peesontsteking
Hartaanval, Beroerte, Bloeddruk, Cholesterol, Pacemaker, Transplantatie, Donor, Bloedtransfusie
Epilepsie, Alzheimer, Dementie, Autisme, ADHD, Depressie, Fobie, Paniekaanval
Slapeloosheid, Slaapapneu, Jicht, Aambeien, Overgewicht, Anorexia, Verslaving, Geheugenverlies
Pil, Zetpil, Hoestdrank, Zalf, Neusspray, Oogdruppels, Paracetamol, Pijnstiller
Slaappil, Vitamine C, Infuus, Injectienaald, Vaccin, Verdoving, Narcose
Operatie, Openhartoperatie, Hechting, Keizersnede, Facelift, Liposuctie, Neuscorrectie, Borstvergroting
Reanimatie, EHBO, Brancard, Defibrillator, Spoedafdeling, Intensive care, Operatiekamer
MRI-scan, Bloedprobe, Urinetest, Zwangerschapstest, Second opinion, Diagnose, Bijsluiter
Beugel, Kunstgebit, Tandplak, Gaatje, Wortelkanaal, Tandsteen, Flosdraad, Mondwater
Prothese, Glazen oog, Steunzolen, Oogmeting, Bijziend, Blindengeleidehond, Lui oog, Staar
Massage, Acupunctuur, Homeopathie, Meditatie, Mindfulness, Dieet, Intermittent fasting
Detox, Eiwitshake, Zonnebank, Gezichtsmasker, Scrub, Stoombad, IJsbad
Boer laten, Scheet, Zweetvoeten, Mondgeur, Slaapzand, Kiespijn, Groeispurt
Puberteit, Overgang, Menstruatie, Eisprong, Embryo, Navelstreng, Placenta`],

  mode: ['Kleding & mode', `
Jeans, T-shirt, Hoodie, Polo (shirt), Blouse, Topje, Naveltruitje
Coltrui, Vest, Blazer, Smoking, Driedelig pak, Avondjurk, Cocktailjurk
Minirok, Plooirok, Kokerrok, Tutu, Hotpants, Legging, Joggingbroek, Skinny jeans
Cargobroek, Zwembroek, Badpak, Trikini, Wetsuit, Onesie, Trainingspak
Sokken, Kniekousen, Netkousen, Panty, Jarretel, Boxershort, String, Slip
Beha, Push-up-bh, Korset, Lingerie, Nachtjapon, Badjas, Pantoffels, Slaapmasker
Winterjas, Regenjas, Bontjas, Leren jas, Trenchcoat, Bodywarmer, Bomberjack, Spijkerjasje
Poncho, Cape, Handschoenen, Wanten, Oorwarmers, Muts, Pet, Hoge hoed
Cowboyhoed, Strohoed, Baret, Sombrero, Tulband, Hoofddoek, Bandana, Bolhoed
Kimono, Sari, Kilt, Toga, Boerka, Lederhose, Dirndl, Hawaïhemd
Sandalen, Teenslippers, Laarzen, Regenlaarzen, Cowboylaarzen, Mocassins, Naaldhakken, Plateauzolen
Sleehakken, Balletschoenen, Voetbalschoenen, Wandelschoenen, Espadrilles, Ballerina's, Instappers
Veters, Schoenlepel, Rits, Knoop, Drukknoop, Knoopsgat, Capuchon, Broekzak
Borstzak, Mouw, Kraag, V-hals, Decolleté, Schoudervulling, Split
Ketting met hanger, Parelketting, Armband, Enkelbandje, Verlovingsring, Trouwring, Zegelring, Navelpiercing
Broche, Manchetknopen, Diadeem, Tiara, Kroon, Haarspeld, Haarband, Zakhorloge
Handtas, Heuptas, Schoudertas, Clutch, Aktetas, Toilettas, Shopper, Monocle
Zijde, Katoen, Wol, Linnen, Leer, Suède, Fluweel, Kant
Denim, Kasjmier, Bont, Polyester, Lycra, Tule, Satijn, Nepbont
Strepen, Stippen, Ruitjes, Bloemenprint, Luipaardprint, Camouflageprint, Schotse ruit, Batik
Neonkleuren, Pasteltinten, Marineblauw, Turquoise, Fuchsia, Beige, Bordeauxrood, Goudkleurig
Catwalk, Paspop, Modeshow, Fashion Week, Haute couture, Vintage, Tweedehands, Fast fashion
Kledingkast, Kapstok, Paskamer, Maattabel, Prijskaartje, Dresscode, Black tie, Casual Friday
Naaimachine, Naald en draad, Vingerhoed, Speldenkussen, Breinaald, Haken, Borduren, Knippatroon
Foundation, Oogschaduw, Eyeliner, Rouge, Concealer, Lipgloss, Nepwimpers, Make-upkwast
Gellak, Kunstnagels, Nagelvijl, Aftershave, Deodorant, Haargel, Haarlak, Droogshampoo
Bodylotion, Zelfbruiner, Handcrème, Nachtcrème, Oogcrème, Wattenschijfje, Epileren, Waxen
Bobkapsel, Knot, Afrokapsel, Dip-dye, Extensions, Tondeuse
Verkleedkleren, Uniform, Schooluniform, Doktersjas, Overall, Carnavalskostuum, Superheldenpak, Kogelvrij vest`],

  huis: ['Huis & tuin', `
Voordeur, Achterdeur, Deurmat, Deurklink, Kattenluik, Brievenbus, Huisnummer, Naambordje
Gang, Woonkamer, Slaapkamer, Badkamer, Keuken, Eetkamer, Garage, Wijnkelder
Dakraam, Dakterras, Dakpan, Dakgoot, Schoorsteen, Regenpijp, Gevel, Gordijn
Rolgordijn, Vensterbank, Behang, Parket, Tapijt, Vloerverwarming, Plafond, Centrale verwarming
Kachel, Thermostaat, Airco, Ventilator, Luchtbevochtiger, Stopcontact, Zekeringkast, Slimme meter
Fauteuil, Poef, Salontafel, Bijzettafel, Eettafel, Barkruk, Klapstoel
Kruk, Bureau, Bureaustoel, Ladekast, Vitrinekast, Paraplubak, Wandklok
Koekoeksklok, Staande klok, Schilderij, Fotolijst, Kandelaar, Geurkaars, Vaas, Bloempot
Kamerplant, Aquarium, Vogelkooi, Kattenbak, Krabpaal, Hondenmand, Hamsterwiel, Terrarium
Stapelbed, Hemelbed, Waterbed, Luchtbed, Matras, Hoofdkussen, Elektrische deken, Nachtkastje
Leeslamp, Lavalamp, Bureaulamp, Schemerlamp, Ledlamp, Dimmer, Theelichtje, Kaarsendover
Televisie, Radiowekker, Luidspreker, Spelcomputer, Thuisbioscoop, Beamer, Internetrouter, Babybedje
Oven, Fornuis, Diepvries, Waterkoker, Koffiezetapparaat, Mixer, Keukenrobot, Airfryer
Sapcentrifuge, Rijstkoker, Snelkookpan, Fonduestel, Keukenweegschaal, Eierwekker
Snijplank, Broodmes, Steelpan, Braadpan, Bakvorm, Ovenschaal, Ovenwant
Pollepel, Spatel, Schilmesje, Knoflookpers, Citruspers, Pepermolen, Vijzel, Trechter
Maatbeker, Zeef, Aluminiumfolie, Bakpapier, Drinkfles, Thermosfles
Bord, Vork, Mes, Lepel, Wijnglas, Bierglas, Theepot, Suikerpot
Dienblad, Onderzetter, Tafelkleed, Placemat, Karaf, IJsblokjes, Koelbox, Flesopener
Douche, Ligbad, Wastafel, Kraan, Badeend, Handdoek, Washandje, Badmat
Wc-borstel, Toiletpapier, Bidet, Zeepdispenser, Tandpasta, Weegschaal, Haardroger, Pincet
Strijkplank, Wasmand, Waslijn, Wasmiddel, Vlekkenmiddel, Bezem, Emmer
Spons, Stofdoek, Plumeau, Afwasmiddel, Afwasborstel, Vuilniszak, Robotstofzuiger, Stoomreiniger
Verhuizing, Inbraak, Lekkage, Kortsluiting, Verstopte wc, Schimmel, Renovatie, Huisstofmijt
Appartement, Penthouse, Villa, Bungalow, Studio, Boerderij, Woonboot, Boomhut
Iglo, Tipi, Chalet, Blokhut, Landhuis, Kraakpand, Studentenkamer, Vakantiehuis
Gazon, Bloembed, Moestuin, Composthoop, Tuinhuis, Terras, Vijver, Fontein
Tuinkabouter, Vogelhuisje, Vogelverschrikker, Tuinslang, Gieter, Spade, Hark, Snoeischaar
Heggenschaar, Bladblazer, Kettingzaag, Tuinstoel, Parasol, Ligstoel, Jacuzzi, Schommel
Wip, Zandbak, Klimrek, Vuurkorf, Tuinfakkel, Windgong, Regenmeter`],

  reizen: ['Reizen & verkeer', `
Vliegtuig, Privéjet, Watervliegtuig, Dubbeldekker, Stoomtrein, Slaaptrein, Goederentrein, Kabelbaan
Monorail, Zwevende trein, Trolleybus, Schoolbus, Touringcar, Dubbeldekkerbus, Pendelbus, Riksja
Tuktuk, Paardenkoets, Arrenslee, Hondenslee, Slee, Skateboard, Eenwieler, Bakfiets
Elektrische fiets, Vouwfiets, Ligfiets, Driewieler, Crossmotor, Scooter, Quad, Sneeuwscooter
Sportwagen, Cabrio, Oldtimer, Terreinwagen, Pick-up, Elektrische auto, Lijkwagen
Politiewagen, Takelwagen, Tankwagen, Bulldozer, Graafmachine, Tank, IJscokar
Roeiboot, Speedboot, Catamaran, Jacht, Containerschip, Olietanker, Vliegdekschip, IJsbreker
Vissersboot, Raderboot, Hovercraft, Jetski, Waterfiets, Rubberboot, Reddingsboot, Piratenschip
Stuur, Koppeling, Gaspedaal, Handrem, Versnellingspook, Achteruitkijkspiegel, Ruitenwisser
Claxon, Koplamp, Mistlamp, Knipperlicht, Uitlaat, Kofferbak, Motorkap, Reservewiel
Airbag, Autogordel, Kinderzitje, Cruisecontrol, Trekhaak, Dakkoffer, Nummerplaat, Navigatiesysteem
Fietsbel, Fietspomp, Fietsslot, Fietshelm, Fietsketting, Zadel, Bagagedrager, Zijwieltjes
Snelweg, Kruispunt, Rotonde, Tunnel, Brug, Ophaalbrug, Hangbrug, Viaduct
Fietspad, Doodlopende straat, Eenrichtingsverkeer, Verkeersdrempel, Spoorwegovergang, Stopbord, Voorrang, Voetgangersgebied
File, Omleiding, Spookrijder, Kettingbotsing, Aanrijding, Lekke band, Pech onderweg
Tankstation, Carwash, Parkeerboete, Parkeerplaats, Alcoholtest, Rijbewijs, Rijexamen
Inhalen, Achteruit inparkeren, Carpoolen, Autodelen, Liften, Roadtrip
Treinstation, Perron, Conducteur, Bagagerek, Eerste klas, Coupé, Vertraging, Overstap
Vliegveld, Gate, Landingsbaan, Verkeerstoren, Bagageband, Metaaldetector, Bodyscan, Taxfreeshop
Businessclass, Gangpad, Raamplaats, Nooduitgang, Zwemvest, Zuurstofmasker, Turbulentie, Noodlanding
Incheckbalie, Instapkaart, Visum, Reisverzekering, Inentingen, Wereldstekker, Nekkussen
Rolkoffer, Backpacken, Wereldreis, Citytrip, Cruise, Interrail, Weekendje weg, Lastminute
Hotel, Hostel, Bed and breakfast, Camping, Glamping, Motel, Resort, Hotellobby
Roomservice, Ontbijtbuffet, Minibar, Kamersleutel, Hotelbar, Zwembadbar, Animatieteam, Dubbel bed
Campingstoel, Luchtmatras, Tentharing, Campinggas, Kampeertafel, Hoofdlamp, Caravanpark, Festivaltent
Strandlaken, Strandstoel, Luchtkasteel, Duikbril, Snorkel, Zwembandje, Surfplank
Souvenirwinkel, Stadsplattegrond, Rondvaart, Stadswandeling, Audiogids, Selfiestick, Bezienswaardigheid, Uitkijktoren
Valuta, Wisselkantoor, Afdingen, Vakantieliefde, Reisdagboek, Taalbarrière, Cultuurshock, Reiskoorts
Skilift, Skipiste, Zwarte piste, Skibril, Skischoenen, Après-ski, Sneeuwketting, Rodelbaan
Bergwandeling, Berghut, Wegwijzer, Wandelkaart, Pelgrimsroute, Duikvakantie, Woestijntocht`],

  doen: ['Doen & voelen', `
Lachen, Huilen, Schreeuwen, Zingen, Dansen, Springen, Rennen, Kruipen
Klimmen, Vallen, Struikelen, Uitglijden, Sluipen, Hinken, Huppelen, Marcheren
Tillen, Duwen, Trekken, Gooien, Vangen, Schoppen, Stampen, Klappen
Zwaaien, Wijzen, Knikken, Schudden, Bukken, Hurken, Leunen, Balanceren
Slapen, Dromen, Dagdromen, Uitslapen, Wakker schrikken, Woelen, Kwijlen, Snuiven
Eten, Drinken, Kauwen, Slikken, Likken, Proeven, Boeren, Smakken
Koken, Bakken, Braden, Frituren, Roeren, Snijden, Schillen, Raspen
Kneden, Flamberen, Marineren, Invriezen, Ontdooien, Aanbranden, Afwassen, Tafeldekken
Strijken, Stofzuigen, Opruimen, Vouwen, Naaien, Breien, Behangen, Verven
Zagen, Boren, Timmeren, Lijmen, Solderen, Schuren, Meten, Graven
Zaaien, Snoeien, Oogsten, Plukken, Water geven, Grasmaaien, Onkruid wieden, Bloemschikken
Vissen, Jagen, Vogels spotten, Wandelen, Fietsen, Joggen, Schaatsen
Lezen, Schrijven, Tekenen, Schilderen, Kleuren, Knutselen, Fotograferen, Filmen
Typen, Bellen, Swipen, Scrollen, Downloaden, Uploaden, Googelen
Kopiëren en plakken, Inloggen, Videobellen, Streamen, Gamen, Bingewatchen, Zappen, Vloggen
Praten, Roddelen, Liegen, Fluiten, Neuriën, Stotteren, Mompelen, Kletsen
Discussiëren, Onderhandelen, Overtuigen, Complimenteren, Plagen, Beledigen, Opscheppen, Klagen
Flirten, Trouwen, Scheiden, Omhelzen, Hand vasthouden, Daten, Versieren, Ghosten
Sparen, Lenen, Betalen, Beleggen, Gokken, Ruilen, Stelen, Weggeven
Verhuizen, Emigreren, Solliciteren, Afstuderen, Spieken, Studeren, Nablijven
Douchen, Tandenpoetsen, Scheren, Haren wassen, Opmaken, Aankleden, Krabben, Neuspeuteren
Hoesten, Zweten, Bibberen, Overgeven, Bloeden, Knarsetanden, Hikken
Verstoppen, Zoeken, Verdwalen, Ontsnappen, Achtervolgen, Bespioneren, Afluisteren, Inbreken
Goochelen, Jongleren, Buikspreken, Imiteren, Improviseren, Poseren, Regisseren, Applaudisseren
Blijdschap, Verdriet, Woede, Angst, Walging, Verbazing, Schaamte, Trots
Verveling, Opluchting, Teleurstelling, Dankbaarheid, Medelijden, Schuldgevoel, Hoop, Wanhoop
Zenuwachtigheid, Stress, Ongeduld, Twijfel, Vertrouwen, Wantrouwen, Haat, Liefde
Liefdesverdriet, Vlinders in je buik, Liefde op het eerste gezicht, Plankenkoorts, Faalangst, Smetvrees, Vliegangst, Leedvermaak
Nostalgie, Melancholie, Euforie, Extase, Kalmte, Opwinding, Vermoeidheid, Honger
Dorst, Jeuk, Kriebel, Pijn, Kou, Warmte, Slaaptekort, Zelfvertrouwen
Moed, Lef, Luiheid, Hebzucht, IJdelheid, Koppigheid, Verlegenheid, Humor
Sarcasme, Ironie, Empathie, Creativiteit, Intuïtie, Discipline, Loyaliteit`],

  kunst: ['Kunst, taal & cultuur', `
Henri Matisse, Paul Cézanne, Paul Gauguin, Auguste Renoir, Edgar Degas, Auguste Rodin, Wassily Kandinsky, Joan Miró
Marc Chagall, Jackson Pollock, Roy Lichtenstein, Keith Haring, Jean-Michel Basquiat, Damien Hirst, Jeff Koons, Ai Weiwei
Rafaël, Botticelli, Caravaggio, Titiaan, Donatello, Goya, Edward Hopper, Marina Abramovic
Antoni Gaudí, Le Corbusier, Frank Lloyd Wright, Zaha Hadid, Norman Foster, Gustave Eiffel, Vitruviusman, De schepping van Adam
De geboorte van Venus, Guernica, De Kus, Waterlelies, Campbell-soepblik, Balloon Dog, Venus van Milo, Meisje met ballon
Impressionisme, Expressionisme, Surrealisme, Kubisme, Popart, Art deco, Art nouveau, Abstracte kunst
Zelfportret, Stilleven, Karikatuur, Cartoon, Portret, Muurschildering, Mozaïek
Glas-in-lood, Fresco, Beeldhouwwerk, Buste, Gipsafdruk, Keramiek, Origami, Kalligrafie
Houtskool, Aquarel, Olieverf, Palet, Penseel, Canvas, Klei
Kunstgalerie, Tentoonstelling, Performance, Installatie, Vervalsing, Meesterwerk, Kunstveiling, Straatkunst
Guggenheim, Uffizi, British Museum, Prado, MoMA, Tate Modern, Madame Tussauds
Faust, Macbeth, Othello, De Odyssee, De Ilias, Divina Commedia, De graaf van Monte-Cristo, De naam van de roos
Oorlog en vrede, Misdaad en straf, 1984, Animal Farm, Brave New World, Lord of the Flies, To Kill a Mockingbird, The Great Gatsby
Pride and Prejudice, Wuthering Heights, Jane Eyre, Dorian Gray, Schateiland, De Hobbit, De Alchemist
De reis om de wereld in 80 dagen, Twintigduizend mijlen onder zee, Honderd jaar eenzaamheid, Lolita, Metamorfosen, Gullivers reizen, Reis naar de maan, De oude man en de zee
Roman, Thriller (genre), Sciencefiction, Autobiografie, Sprookje, Fabel, Gedicht, Haiku
Limerick, Sonnet, Rijmwoordenboek, Luisterboek, E-book, Bestseller, Boekenclub, Boekenlegger
Hoofdstuk, Voorwoord, Epiloog, Cliffhanger, Plottwist, Spoiler, Antiheld, Happy end
Theater, Toneelstuk, Tragedie, Komedie, Pantomime, Marionet, Poppenkast, Schimmenspel
Souffleur, Decor, Coulissen, Generale repetitie, Auditie, Premiere, Monoloog, Rekwisiet
Stomme film, Zwart-witfilm, Tekenfilm, Documentaire, Western, Romantische komedie, Horrorfilm, Remake
Trailer, Aftiteling, Ondertiteling, Green screen, Special effects, Stand-in, Bloopers, Filmset
Oscar, Gouden Palm, Golden Globe, Emmy Award, Walk of Fame, Bollywood, Filmfestival van Cannes
Realityserie, Talkshow, Quiz, Soap, Nieuwsuitzending, Reclamespot, Sitcom, Talentenjacht
Pirouette, Spagaat, Spitzen, Tapdansen, Streetdance, Stijldansen, Volksdansen, Balzaal
Engels, Frans, Duits, Spaans, Italiaans, Portugees, Russisch, Chinees
Japans, Arabisch, Turks, Grieks, Zweeds, Hebreeuws, Hindi, Zoeloe
Bonjour, Guten Tag, Hola, Ciao, Grazie, Merci, Aloha, Namasté
Hasta la vista, C'est la vie, Carpe diem, Veni vidi vici, Hakuna matata, Bon appétit, À la carte, Happy hour
Spreekwoord, Anagram, Acroniem, Accent, Dialect, Moedertaal, Trema, Vraagteken`],

  werk: ['School, werk & geld', `
Klaslokaal, Schoolplein, Schoolreis, Rapport, Schoolfeest, Kleuterklas, Middelbare school, Universiteit
Spreekbeurt, Groepswerk, Scriptie, Afstudeerfeest, Collegezaal
Aardrijkskunde, Wiskunde, Muziekles, Tekenles, Seksuele voorlichting, Schoolfoto, Schoolbel
Lievelingsvak, Pestkop, Boekenwurm, Spijbelaar, Nerd
Tafel van zeven, Hoofdrekenen, Staartdeling, Dictee, Spelfout, Leesbril, Schoolkrant, Beurs
Potlood, Vulpen, Balpen, Viltstift, Krijtje, Passer, Rekenmachine, Puntenslijper
Ringmap, Agenda, Paperclip, Nietmachine, Perforator, Plakband, Whiteboard
Kopieerapparaat, Archiefkast, Prikbord, Inktpatroon, Stempel, Briefpapier, Lamineermachine
Kantoor, Kantoortuin, Vergaderzaal, Kantine, Koffieautomaat, Waterkoeler, Lunchpauze
Teambuilding, Bedrijfsuitje, Personeelsfeest, Videovergadering, Presentatie, Brainstorm, Deadline, Overuren
Curriculum vitae, Motivatiebrief, Proeftijd, Arbeidscontract, Promotie, Collega, Baas
Vakantiedagen, Ziekmelding, Sabbatical, Nachtdienst, Ploegendienst
Zelfstandige, Start-up, Multinational, Familiebedrijf, Fabriek, Lopende band, Magazijn, Veiligheidshelm
Hoofdkantoor, Faillissement, Fusie, Overname, Monopolie, Concurrentie, Klantenservice, Klachtenbrief
Vakbond, Minimumloon, Werkloosheid, Carrièreswitch, Netwerken, Gouden handdruk, Klokkenluider
Bankrekening, Spaarrekening, Overschrijving, Rekeningnummer
Contant geld, Muntstuk, Bankbiljet, Wisselgeld, Euro, Dollar, Britse pond, Yen
Roebel, Zwitserse frank, Lire, Peseta, Cryptomunt, Goudstaaf, Aandelen, Obligatie
Beursgang, Dividend, Winst, Verlies, Schulden, Lening, Rente, Aflossing
Factuur, Aanmaning, Belastingaangifte, Btw, Erfenis, Testament, Alimentatie
Zakgeld, Fooienpot, Bonus, Budget, Boekhouding, Zwart geld, Witwassen
Belastingparadijs, Omkoping, Valsmunterij, Piramidespel, Verzekering, Crowdfunding, Sponsor, Donatie
Winkelcentrum, Supermarkt, Webshop, Marktkraam, Vlooienmarkt, Antiekwinkel, Boetiek
Boodschappenlijst, Barcode, Etalage, Kassa, Klantenkaart, Reclamefolder
Twee halen één betalen, Impulsaankoop, Miskoop, Winkeldiefstal, Proefabonnement, Kleine lettertjes`],

  mysterie: ['Misdaad, mythes & mysterie', `
Moord, Diefstal, Ontvoering, Bankoverval, Chantage, Losgeld, Fraude, Oplichter
Seriemoordenaar, Huurmoordenaar, Inbreker, Autodief, Kunstroof, Drugsdealer, Smokkelaar, Stalker
Alibi, Motief, Getuigenverklaring, Bewijsmateriaal, Verdachte, Dader, Medeplichtige, Handlanger
Plaats delict, DNA-spoor, Voetafdruk, Bloedspoor, Moordwapen, Forensisch onderzoek, Autopsie, Lijkenhuis
Handboeien, Politiehond, Verhoor, Leugendetector, Arrestatie, Huiszoeking, Achtervolging
Rechtbank, Jury, Vonnis, Levenslang, Doodstraf, Elektrische stoel, Borgtocht
Gevangeniscel, Tralies, Enkelband, Isoleercel, Celgenoot, Gevangenisuitbraak, Vrijlating
Pistool, Revolver, Machinegeweer, Dolk, Zwaard, Handgranaat, Dynamiet, Tijdbom
Kruisboog, Bazooka, Pepperspray, Traangas, Boksbeugel, Gif, Valstrik, Bivakmuts
Bonnie en Clyde, Charles Manson, Ted Bundy, Lucky Luciano, Billy the Kid, Jesse James, Ned Kelly, El Chapo
John Dillinger, Lee Harvey Oswald, Bernie Madoff, O.J. Simpson, Anna Delvey, Butch Cassidy, Unabomber
Cosa Nostra, Yakuza, Peetvader, Triade, Camorra, Cartel, Straatbende, Motorbende
Dubbelspion, Geheime code, Geheim genootschap, Vermomming, Schuilnaam, Afluisterapparaat, Onzichtbare inkt, Geheime gang
Spook, Klopgeest, Geestverschijning, Seance, Ouijabord, Medium, Bezeten
Kerkhof, Grafsteen, Doodskist, Lijkwade, Middernacht, Vloek
Zwarte magie, Toverstaf, Toverspreuk, Toverdrank, Heksenketel, Bezemsteel, Tovenaar
Steen der Wijzen, Heilige Graal, Excalibur, Camelot, El Dorado, Shangri-La, Bron van de eeuwige jeugd, Schatkaart
Elf, Dwerg, Kabouter, Trol, Reus, Fee, Ork, Kobold
Boeman, Tandenfee, Zandmannetje, Boze stiefmoeder, Prins op het witte paard, Kikkerprins, Vliegend tapijt, Geest in de fles
Faun, Harpij, Chimaera, Golem, Demon, Engel, Duivel
Magere Hein, Lucifer (engel), Beschermengel, Hemel, Hel, Vagevuur, Zondvloed, Toren van Babel
Zevenmijlslaarzen, Glazen muiltje, Vergiftigde appel, Toverspiegel, Toverbonen, Gouden eieren
Ufo, Marsmannetje, Graancirkel, Roswell, Buitenaardse ontvoering, Vliegende schotel, Tijdreizen, Parallel universum
Chupacabra, Slenderman, Spookschip, Spookstad, Poltergeist
Lijkwade van Turijn, Illuminati, Einde van de wereld, Philadelphia-experiment, Verdwenen vlucht MH370, Mary Celeste
Telepathie, Telekinese, Helderziende, Zesde zintuig, Buitenlichamelijke ervaring, Bijna-doodervaring, Vorig leven, Handlezen
Sterrenbeeld Ram, Weegschaal (sterrenbeeld), Boogschutter, Waterman, Maagd, Tweelingen, Numerologie, Geluksgetal
Hoefijzer, Gebroken spiegel, Konijnenpootje, Talisman, Pentagram, Labyrint, Kruik
Sekte, Mensenoffer, Kannibaal, Marteling, IJzeren maagd, Pijnbank`]
};

const CATEGORIEEN = Object.entries(RUW).map(([id, [naam, tekst]]) => ({
  id, naam, woorden: tekst.split(/[,\n]/).map(w => w.trim()).filter(Boolean)
}));
