import { useMemo, useState } from "react";

import DialectSelector from "./DialectSelector";
import InputArea from "./InputArea";
import OutputArea from "./OutputArea";

import { NumDialect, VogDialect } from "../../engine";

function Translator() {
  const [dialect, setDialect] = useState("vog");

  const [text, setText] = useState("");

  const vog = useMemo(() => new VogDialect(), []);
  const num = useMemo(() => new NumDialect(), []);

  const output = useMemo(() => {
    switch (dialect) {
      case "vog":
        return vog.encode(text);

      case "num":
        return num.encode(text);

      default:
        return "";
    }
  }, [dialect, text, vog, num]);

  return (
    <>
      <DialectSelector value={dialect} onChange={setDialect} />

      <br />

      <InputArea value={text} onChange={setText} />

      <br />

      <OutputArea value={output} />
    </>
  );
}

export default Translator;
