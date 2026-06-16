import concurrently from 'concurrently';

concurrently([
  {
    command: 'bun run --workspace=client dev',
    name: 'client',
    prefixColor: 'green',
  },
  {
    command: 'bun run --workspace=server dev',
    name: 'server',
    prefixColor: 'blue',
  },
]);
