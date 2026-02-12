import { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setLength] = useState(9);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+[]{}";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <div className="px-4 py-2 rounded">
      <h1>Password Generator</h1>
      <div>
      <input
        type="text"
        value={password}
        readOnly
        className="border p-2 w-200"
      />
     <button className="bg-blue-500 text-white px-4 py-2 rounded">
  Copy
</button>
</div>
      <div className="mt-4">
        <input
          type="range"
          min="6"
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
        <label> Length: {length}</label>
      </div>

      <div>
        <input
          type="checkbox"
          checked={numberAllowed}
          onChange={() => setNumberAllowed((prev) => !prev)}
        />
        <label> Numbers</label>
      </div>

      <div>
        <input
          type="checkbox"
          checked={charAllowed}
          onChange={() => setCharAllowed((prev) => !prev)}
        />
        <label> Special Characters</label>
      </div>
    </div>
  );
}

export default App;
