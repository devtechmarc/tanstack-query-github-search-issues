export const sleep = (segs : number) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(true);
        }, segs * 1000);
    })
}