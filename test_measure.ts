import { measureEndpointPerformance } from './src/utils/measureEndpointPerformance.ts';

async function runTest() {
  console.log('Testing HTTPS target...');
  const res1 = await measureEndpointPerformance('https://httpbin.org/get');
  console.log('HTTPS Result:', JSON.stringify(res1, null, 2));

  console.log('\nTesting Plain HTTP target (TLS expected to be 0ms)...');
  const res2 = await measureEndpointPerformance('http://httpbin.org/get');
  console.log('HTTP Result:', JSON.stringify(res2, null, 2));

  // Assertions
  const checkValidation = (r, name) => {
    const sum = r.waterfall.dnsLookupMs + r.waterfall.tlsHandshakeMs + r.waterfall.ttfbMs;
    console.log(`\n[${name}] Total Latency: ${r.totalLatencyMs}ms, Component Sum: ${sum.toFixed(1)}ms`);
    if (r.totalLatencyMs < sum) {
      console.error(`FAIL: Total Latency (${r.totalLatencyMs}) < Waterfall Sum (${sum})`);
    } else {
      console.log(`SUCCESS: Total Latency >= Waterfall Sum`);
    }
  };

  checkValidation(res1, 'HTTPS');
  checkValidation(res2, 'HTTP');
}

runTest().catch(console.error);
