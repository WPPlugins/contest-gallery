cgJsClass.gallery.sorting.reset = function (gid,isInit) {

    if(cgJsData[gid].fullImageDataFiltered){
        cgJsData[gid].fullImageDataFilteredBakBeforeReset = {};
        for (var orderKey in cgJsData[gid].fullImageDataFiltered){
            if(!cgJsData[gid].fullImageDataFiltered.hasOwnProperty(orderKey)){
                break;
            }
            cgJsData[gid].fullImageDataFilteredBakBeforeReset[orderKey] = cgJsData[gid].fullImageDataFiltered[orderKey];
        }
    }
    cgJsData[gid].fullImageDataFiltered = {};
    if(isInit){
        cgJsData[gid].fullImageData = {};
    }
    // this here has to be done one time before to create full imageDataFiltered properly
    if(cgJsData[gid].options.pro.PreselectSort=='custom'){
        var newData = cgJsClass.gallery.sorting.sortByPositionId(gid);
        //console.trace();
        //debugger
        cgJsData[gid].image = cgJsClass.gallery.sorting.ascPosition(newData);
    }else{
        // so all the rest will be sorted criteria and then id descend as second!
        var newData = cgJsClass.gallery.sorting.sortById(gid);
        cgJsData[gid].image = cgJsClass.gallery.sorting.desc(newData);
    }
    cgJsData[gid].fullImageDataFiltered = cgJsData[gid].image;
    if(isInit){
        cgJsData[gid].fullImageData = cgJsData[gid].image;
    }

};