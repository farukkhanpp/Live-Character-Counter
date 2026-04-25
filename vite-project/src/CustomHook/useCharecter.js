import { useState } from "react";



let maxLength = 100;

const useCharacterCount = (maxLength) => {

    const [text, setText] = useState("");

    const CharChange = (e) => {
        const value = e.target.value;
        console.log(value);

        if (value.length <= maxLength) {
            setText(value);
        }
        else {
            alert("Reached Limit..");
        }
    };

    const Reset = (value) => {
        setText("");
    }




    return {
        text,
        CharChange,
        charCount: text.length,
        maxLength,
        Reset,
    };
};

export default useCharacterCount;