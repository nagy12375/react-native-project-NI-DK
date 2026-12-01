import { useEffect, useState } from 'react';

export default function useBejegyzes() {
  const [utinaplo, setUtinaplo] = useState([]);
  const [betolt, setBetolt] = useState(true);
  const [bejegyzesek,setBejegyzesek] = useState([
  { id: '1' ,cim: 'Tesco', hely: 'Eger', kedvenc: false },
  { id: '2', cim: 'Jankó', hely: 'Eger', kedvenc: false },
  { id: '3', cim: 'Lidl', hely: 'Eger', kedvenc: true },
]);



  useEffect(() => {
    if (utinaplo.length === 0) {
      setUtinaplo(bejegyzesek);
    }
    setBetolt(false);
  }, [utinaplo.length]);
  function ujBejegyzes(cim, hely) {
    setUtinaplo((e) => [...e, { id:Date.now().toString(), cim, hely, kedvenc: false }]);
  }
  function kedvencValtas(id) {
    setUtinaplo((e) =>
      e.map((elem) =>
        elem.id === id
          ? {
              ...elem,
              kedvenc: !elem.kedvenc,
            }
          : elem,
      ),
    );
  }
  return {
    utinaplo,
    betolt,
    ujBejegyzes,
    kedvencValtas,
  };
}
