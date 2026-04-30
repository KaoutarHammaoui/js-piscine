function chunk(arr,size){
    let final=[];
    let chunky=[];

    for(let i=0;i<arr.length;i+=size){
         let chunky=[]
        for(let j=i;j<i+size && j<arr.length;j++){
            chunky=[...chunky,arr[j]]
        }
        
        final.push(chunky)
    }


    return final

}

// console.log(JSON.stringify(chunk([1,2,3,4,5],2)))