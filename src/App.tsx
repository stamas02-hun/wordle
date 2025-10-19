import {type ReactElement, useEffect, useState} from 'react'
import './App.css'
import Row from "./components/Row.tsx";

const WORDS: string[] = ['about','other','which','their','there','first','would','these','click','thing','could','where','after','again','still','never','every','great','small','world','house','water','money','child','woman','point','start','night','power','music','under','party','story','field','month','voice','sleep','break','place','white','black','brown','green','light','earth','ocean','river','dream','glass','heart','young','teach','award','price','trade','phone','press','movie','stage','level','style','owner','score','blood','truth','force','image','order','spend','count','close','bring','carry','brand','brain','bread','broad','brush','build','built','cable','candy','catch','cause','chair','chase','cheap','check','chest','chief','clean','clear','climb','clock','coach','coast','color','cover','craft','crash','cream','crime','cross','crowd','crush','daily','dance','delay','depth','diary','direct','doubt','dozen','draft','drive','drink','drill','drama','dress','eagle','eight','empty','enemy','enjoy','enter','entry','equip','essay','event','exact','exist','extra','faint','faith','false','fancy','favor','fetch','fiber','fight','final','float','floor','focus','frame','fresh','front','fruit','funny','ghost','giant','given','globe','going','greet','gross','group','guard','guess','guest','habit','happy','harsh','heavy','hence','hilly','hinge','honor','horse','hotel','hurry','inner','input','index','issue','joint','judge','juice','label','labor','large','laugh','layer','learn','lemon','listed','local','logic','loose','lower','lucky','magic','major','maker','march','match','metal','meter','might','minor','minus','model','moral','motor','mount','mouth','noise','north','novel','nurse','offer','often','ought','paint','panel','paper','peace','phase','photo','plain','plant','plate','pound','pride','prime','print','prior','prize','probe','proud','prove','pulse','pupil','queen','quick','quiet','radio','range','ratio','reach','ready','realm','rebel','refer','renew','reply','rider','rifle','right','robot','rocky','rough','round','route','royal','rural','scale','scene','scope','sense','serve','setup','share','sharp','sheep','sheet','shelf','shift','shine','shirt','shock','shore','short','sight','since','skill','slice','slide','smart','smile','smoke','solid','solve','sound','south','space','speak','speed','spite','split','spoil','sport','staff','stand','steam','steel','stick','stock','store','storm','stove','strap','straw','study','stuff','sugar','suite','super','sweet','swing','table','taste','teeth','theme','thick','think','third','throw','tight','title','today','topic','total','touch','tough','tower','track','train','treat','trend','trial','trick','truck','trust','truth','twice','union','unity','upper','urban','value','video','vital','voice','visit','waste','watch','wheel','while','whole','whose','worry','worse','worst','worth','write','wrong','yield','youth'];

function App() {

    const [word, setWord] = useState<string>('');
    const [guesses, setGuesses] = useState<string[]>(Array(6).fill(null));
    const [currentGuess, setCurrentGuess] = useState<string>('');
    const [isGameFinished, setIsGameFinished] = useState<boolean>(false);
    const [isCheatOn, setIsCheatOn] = useState<boolean>(false);

    useEffect(() => {
        setWord(WORDS[Math.floor(Math.random() * WORDS.length)]);
    }, []);

    useEffect(() => {
        function handleKeydown(event: KeyboardEvent): void {
            if (isGameFinished) return;
            else if (event.key === 'Backspace') {
                setCurrentGuess(currentGuess.slice(0, -1));
            }
            else if (event.key === 'Enter' ) {
                if (currentGuess.length !== 5) return;

                const newGuesses = [...guesses];
                newGuesses[newGuesses.findIndex((value: string | null) => value === null)] = currentGuess;
                setGuesses(newGuesses);
                setCurrentGuess('');

                if (currentGuess === word) {
                    setIsGameFinished(true);
                    return;
                }
            }
            else {
                if (currentGuess.length === 5) return;
                if (event.key < 'a' || event.key > 'z') return;
                setCurrentGuess(currentGuess + event.key);
            }
        }

        window.addEventListener('keydown', handleKeydown);
        return () => window.removeEventListener('keydown', handleKeydown);
    }, [currentGuess, isGameFinished, word, guesses]);

    return (
    <>
        <button onClick={() => setIsCheatOn(!isCheatOn)}>{isCheatOn ? word : 'Show solution'}</button>
        {
            guesses.map((guess: string, index: number): ReactElement => {
                const isCurrentGuess: boolean = index === guesses.findIndex((value: string | null) => value === null);
                return (
                    <Row key={index} guess={isCurrentGuess ? currentGuess : guess ?? ''} word={word} isFinal={!isCurrentGuess && guess !== null} />
                )
            })
        }
    </>
  )
}

export default App
