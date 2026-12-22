const os = require('node:os');

const originalNetworkInterfaces = os.networkInterfaces;

os.networkInterfaces = function () {
  try {
    return originalNetworkInterfaces.call(os);
  } catch {
    return {};
  }
};