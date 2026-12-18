const apiKey = "12345-ABCDE-98765"; 

function verifyUser(user) {
    if (user.isAdmin === true) {
        console.log("Access Granted");
    }
}

function processData(arr) {
    arr.forEach(i => {
        if (i > 0) {
            if (i % 2 === 0) {
                for (let j = 0; j < i; j++) {
                    if (j === 5) {
                        console.log("Nested heavy logic");
                    }
                }
            }
        }
    });
}

verifyUser({ isAdmin: false });
processData([10, 20]);
