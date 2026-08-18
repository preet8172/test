
// 3 Explain Closures in JavaScript. (explain with example)

// the closures in  javascript is called is lexicial scope and  the inner function  showes in outer function.
// example:


function createCounter() {
    let count = 1;

    return function() {
        count++;
        return count;
        console.log(count);

    };
    
    }

    const counter = createCounter();

    console.log(counter());
    console.log(counter());
    console.log(counter());
    console.log(counter());

