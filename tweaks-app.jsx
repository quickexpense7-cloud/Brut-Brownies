/* Peaky Brownies — Tweaks app. Expressive, feel-reshaping controls. */
const { useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "atitude": "padrao",
  "cantos": "macio",
  "destaque": "#C9F23B",
  "gingado": 18,
  "brilho": 0.55
}/*EDITMODE-END*/;

// macro maps — each option reshapes several variables at once
const ATITUDE = {
  calma:    { "--mq-speed":"46s", "--lift":"-1px", "--reveal-dist":"16px", "--jig-speed":"6s",   "--jig-rot":"2deg" },
  padrao:   { "--mq-speed":"30s", "--lift":"-2px", "--reveal-dist":"30px", "--jig-speed":"4.4s", "--jig-rot":"3deg" },
  selvagem: { "--mq-speed":"16s", "--lift":"-4px", "--reveal-dist":"50px", "--jig-speed":"2.8s", "--jig-rot":"6deg" },
};
const CANTOS = {
  reto:    { "--r-sm":"2px",  "--r-md":"3px",  "--r-lg":"5px"  },
  macio:   { "--r-sm":"12px", "--r-md":"18px", "--r-lg":"26px" },
  redondo: { "--r-sm":"20px", "--r-md":"32px", "--r-lg":"46px" },
};
const DESTAQUE = ["#C9F23B", "#FF6B4A", "#4D7CFF", "#F5B43C", "#FF5C9A"];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    const r = document.documentElement.style;
    const atit = ATITUDE[t.atitude] || ATITUDE.padrao;
    const cant = CANTOS[t.cantos] || CANTOS.macio;
    Object.entries(atit).forEach(([k, v]) => r.setProperty(k, v));
    Object.entries(cant).forEach(([k, v]) => r.setProperty(k, v));
    r.setProperty("--lime", t.destaque);
    r.setProperty("--glow-color", t.destaque);
    r.setProperty("--jig-amp", t.gingado + "px");
    r.setProperty("--glow", String(t.brilho));
  }, [t]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Vibe" />
      <TweakRadio label="Atitude" value={t.atitude}
        options={[{label:"Calma",value:"calma"},{label:"Padrão",value:"padrao"},{label:"Selvagem",value:"selvagem"}]}
        onChange={(v) => setTweak("atitude", v)} />
      <TweakRadio label="Cantos" value={t.cantos}
        options={[{label:"Reto",value:"reto"},{label:"Macio",value:"macio"},{label:"Redondo",value:"redondo"}]}
        onChange={(v) => setTweak("cantos", v)} />
      <TweakColor label="Cor de destaque" value={t.destaque}
        options={DESTAQUE}
        onChange={(v) => setTweak("destaque", v)} />

      <TweakSection label="O brownie" />
      <TweakSlider label="Gingado" value={t.gingado} min={0} max={40} step={1} unit="px"
        onChange={(v) => setTweak("gingado", v)} />
      <TweakSlider label="Brilho interno" value={t.brilho} min={0} max={1} step={0.05}
        onChange={(v) => setTweak("brilho", v)} />
    </TweaksPanel>
  );
}

const __root = document.getElementById("tweaks-root");
ReactDOM.createRoot(__root).render(<App />);
