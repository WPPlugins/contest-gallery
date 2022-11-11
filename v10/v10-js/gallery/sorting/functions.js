cgJsClass.gallery.sorting.functions={};
cgJsClass.gallery.sorting.functions.getDataForEventuallySortReset = function(gid){

    // then take fullImageDataFilteredBakBeforeReset sorted but plain like rawData at beginning
    if(cgJsData[gid].vars.searchInputCollectedIds && Object.keys(cgJsData[gid].vars.searchInputCollectedIds).length != Object.keys(cgJsData[gid].vars.rawData).length
    ){
        var data = {};
/*        for (var orderKey in cgJsData[gid].fullImageDataFilteredBakBeforeReset){
            if(!cgJsData[gid].fullImageDataFilteredBakBeforeReset.hasOwnProperty(orderKey)){
                break;
            }
            var firstKey = Object.keys(cgJsData[gid].fullImageDataFilteredBakBeforeReset[orderKey])[0];
            var realIdToCompare = cgJsData[gid].fullImageDataFilteredBakBeforeReset[orderKey][firstKey]['id'];

            if(cgJsData[gid].vars.searchInputCollectedIds .hasOwnProperty(realIdToCompare)){
                data[cgJsData[gid].fullImageDataFilteredBakBeforeReset[orderKey][firstKey]['id']] = cgJsData[gid].fullImageDataFilteredBakBeforeReset[orderKey][firstKey];
            }
        }*/
        for (var realId in cgJsData[gid].vars.rawData){
            if(!cgJsData[gid].vars.rawData.hasOwnProperty(realId)){
                break;
            }
            if(cgJsData[gid].vars.searchInputCollectedIds.hasOwnProperty(realId)){
                data[realId] = cgJsData[gid].vars.rawData[realId];
            }
        }
    }else{
        var data = cgJsData[gid].vars.rawData;
    }
    return data;
};
