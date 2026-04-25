'use strict';

// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////

// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve('p1 resl');
//   }, 1000);
// });

// const p4 = new Promise((resolve, reject) => {
//   //   console.log('p4');
//   setTimeout(() => {
//     resolve('rejcet');
//   }, 1000);
// });

// const p2 = new Promise((resolve, reject) => resolve('hey'));
// const p3 = Promise.resolve('p3 shy');

// p1.then(res => {
//   console.log(res);
// }).catch(err => console.error(err));
// console.log(p4);

// const check = false;

// const promise = new Promise((resolve, reject) => {
//   if (check) {
//     resolve('Resolved Promise');
//   } else {
//     reject('Reject Promise');
//   }
// })
//   .then(res => console.log(res))
//   .catch(err => {
//     console.error(err);
//   });

// (p1, p2, p3);

// const p1 = Promise.resolve('p1');
// const p2 = Promise.resolve('p2');
// const p3 = Promise.reject('p3');

// p1.then(res => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log(res);
//       return resolve(p2);
//     }, 5000);
//   });
// })
//   .then(res => {
//     console.log(res);
//     return p3;
//   })
//   .then(res => console.log(res))
//   .catch(err => console.error(err));

//promise all function

// function myPromiseAll(promises) {
//   return new Promise((x, y) => {
//     const result = [];
//     let completed = 0;

//     promises.forEach((promise, index) => {
//       promise
//         .then(val => {
//           result[index] = val;
//           completed++;
//           if (completed === promises.length) {
//             x(result);
//           }
//         })
//         .catch(err => {
//           y(err);
//         });
//     });
//   });
// }

// myPromiseAll([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)]).then(
//   values => console.log(values),
// );

// myPromiseAll([
//   Promise.resolve(1),
//   Promise.reject('error!'),
//   Promise.resolve(3),
// ]).catch(err => console.log(err));

//Implementing promiseRetry

// function promiseRetry(fn, retries) {
//   return new Promise((resolve, reject) => {
//     fn()
//       .then(res => resolve(res))
//       .catch(err => {
//         if (retries === 0) {
//           reject(err);
//         } else {
//           promiseRetry(fn, retries - 1)
//             .then(resolve)
//             .catch(reject);
//         }
//       });
//   });
// }

// promiseRetry(() => fetch('/api/data'), 3)
//   .then(data => console.log('success!', data))
//   .catch(err => console.log('failed after 3 retries:', err));

//Implementing promiseAllSettled

// function promiseAlSettled(promises) {
//   const result = [];
//   let countDown = 0;

//   return new Promise((resolve, reject) => {
//     promises.forEach((promise, index) => {
//       promise
//         .then(res => {
//           result[index] = { status: 'fullfilles', value: res };
//         })
//         .catch(err => {
//           result[index] = { status: 'rejected', reason: err };
//         })
//         .finally(() => {
//           countDown++;
//           if (countDown === promises.length) {
//             resolve(result);
//           }
//         });
//     });
//   });
// }

// promiseAlSettled([
//   Promise.resolve(1),
//   Promise.resolve(2),
//   Promise.resolve(3),
// ]).then(values => console.log(values));

// promiseAlSettled([
//   Promise.resolve(1),
//   Promise.reject('error!'),
//   Promise.resolve(3),
// ])
//   .then(value => console.log(value))
//   .catch(err => console.log(err));

//Implementing promiseRace

// function promiseRace(promises) {
//   if (!promises || promises.length === 0) {
//     return new Promise(() => {});
//   }

//   return new Promise((resolve, reject) => {
//     promises.forEach(promise => {
//       promise.then(resolve, reject);
//     });
//   });
// }

// promiseRace([Promise.resolve(1), Promise.reject('error!'), Promise.resolve(3)])
//   .then(value => console.log(value))
//   .catch(err => console.error(err));

//Implementaing promiseAny

// function promiseAny(promises) {
//   let agerr = [];
//   let countDown = 0;
//   return new Promise((resolve, reject) => {
//     promises.forEach((promise, index) => {
//       promise
//         .then(res => {
//           resolve(res);
//         })
//         .catch(err => {
//           agerr[index] = err;
//           countDown++;
//           if (countDown === promises.length) {
//             reject(new AggregateError(agerr, 'All Promise rejected'));
//           }
//         });
//     });
//   });
// }

// promiseAny([Promise.reject(1), Promise.reject('error!'), Promise.reject(3)])
//   .then(value => console.log(value))
//   .catch(err => console.error(err.errors));

//9.question:

// async function main() {
//   console.log('1');

//   await new Promise(resolve => {
//     console.log('2');

//     setTimeout(() => {
//       console.log('3');
//       resolve();
//       console.log('4');
//     }, 0);

//     console.log('5');
//   });

//   console.log('6');
// }

// console.log('7');
// main();
// console.log('8');

//10Q

async function fetchData() {
  console.log('fetchData start');

  const result = await new Promise(resolve => {
    console.log('promise start');

    setTimeout(() => {
      resolve('data');
    }, 0);

    console.log('promise end');
  });

  console.log('fetchData end:', result);
  return result;
}

async function processData() {
  console.log('processData start');

  const data = await fetchData();

  console.log('processData end:', data);
}

console.log('script start');

processData();

Promise.resolve()
  .then(() => console.log('p1'))
  .then(() => console.log('p2'));

console.log('script end');

// script start
// processData start
// script end          // ← too early!
// fetchData start     // ← should be before script end!
// p1
// p2
// promise start       // ← should be before script end!
// promise end         // ← should be before script end!
// fetchData end: data
// // missed processData end!
