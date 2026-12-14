// Não importe './environment' aqui: no build de produção esse arquivo é
// substituído por este, o que criaria uma importação circular.
import { commonEnvironment } from './environment.common';

export const environment = {
  ...commonEnvironment,
  production: true,
};
