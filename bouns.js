var findKthPositive = function(arr, k) {
let frqArr = new Array(1001).fill(0)
for (i=0;i<arr.length;i++){
frqArr[arr[i]]=1
}
ansArr=[]
for (i=1;i<frqArr.length;i++){
    if(frqArr[i]==0){
ansArr.push(i)
    }
}
let next = 1001;
    while (ansArr.length < k) {
        ansArr.push(next)
        next++
    }
return ansArr[k-1]
}

console.log(findKthPositive([1,2,3,4],2))