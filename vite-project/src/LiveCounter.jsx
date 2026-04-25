import useCharacterCount from "./CustomHook/useCharecter";
import "./LiveCounter.css";


const LiveCounter = () => {

    const { text, CharChange, charCount, maxLength, Reset } = useCharacterCount(50);

    return (
        <div>
            <h2>Live Character Counter</h2>
            <textarea value={text} onChange={CharChange} placeholder="Type something..." />
            <p>{charCount} / {maxLength} characters </p>
            <button className="cta" onClick={Reset}>
                <span>Remove</span>
                <svg width="15px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                </svg>
            </button>

        </div>
    );
};

export default LiveCounter;