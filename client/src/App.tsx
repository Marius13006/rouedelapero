import * as React from 'react';
import './index.css';
import { Route, Switch } from 'wouter';
import HomePage from './pages/HomePage';
import WheelPage from './pages/WheelPage';
import ResultPage from './pages/ResultPage';
import PremiumPage from './pages/PremiumPage';
import PartySetupPage from './pages/PartySetupPage';
import NotFound from './pages/not-found';

export default function App() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/wheel/:mode" component={WheelPage} />
      <Route path="/result/:mode/:id" component={ResultPage} />
      <Route path="/premium" component={PremiumPage} />
      <Route path="/party-setup" component={PartySetupPage} />
      <Route path="*" component={NotFound} />
    </Switch>
  );
}
