declare const pendo: {
  initialize: (options: {
    visitor: { id: string };
    buildId?: string;
  }) => void;
  track: (eventName: string, properties?: Record<string, string | number | boolean>) => void;
};
