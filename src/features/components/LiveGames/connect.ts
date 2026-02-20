export function createConnection(table: string) {
  // A real implementation would actually connect to the server
  let connectedCallback: (() => void) | null = null;
  let timeout: ReturnType<typeof setTimeout>;
  return {
    connect() {
      timeout = setTimeout(() => {
        if (connectedCallback) {
            console.log('connected to ' + table);
            connectedCallback();
        }
      }, 100);
    },
    on(event: 'connected', callback: () => void) {
      if (connectedCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'connected') {
        throw Error('Only "connected" event is supported.');
      }
      connectedCallback = callback;
    },
    disconnect() {
      clearTimeout(timeout);
    }
  };
}
