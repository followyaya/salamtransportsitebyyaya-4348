import { useState } from "react";
import { Route, Switch } from "wouter";
import Index from "./pages/index";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import { LanguageContext, type Lang } from "./hooks/use-language";

function App() {
  const [lang, setLang] = useState<Lang>("fr");

  return (
    <Provider>
      <LanguageContext.Provider value={{ lang, setLang }}>
        <Switch>
          <Route path="/" component={Index} />
        </Switch>
      </LanguageContext.Provider>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
