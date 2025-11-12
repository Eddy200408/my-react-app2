// This file is the standard reportWebVitals helper from Create React App.
// It forwards web-vitals metrics to an optional callback (e.g. for analytics).

type ReportWebVitalsCallback = (metric: any) => void;

const reportWebVitals = (onPerfEntry: ReportWebVitalsCallback | undefined) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
