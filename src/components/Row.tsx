export default function Row({ guess, word, isFinal }: { guess: string | null, word: string, isFinal: boolean }) {
    const tiles = [];


    for (let i = 0; i < 5; i++) {
        const char = guess![i];
        let className = 'tile';

        if (isFinal) {
            if (char === word[i]) className += ' correct';
            else if (word.includes(char)) className += ' wrong-place';
            else className += ' wrong';
        }

        tiles.push(<div key={i} className={className}>{char}</div>);
    }

    return (
        <div className='row'>
            {tiles}
        </div>
    )
}