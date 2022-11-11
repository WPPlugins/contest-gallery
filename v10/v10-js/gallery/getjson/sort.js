cgJsClass.gallery.getJson.getSortValuesTstamp = function(gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,newImageIdsArrayFromUpload){

    //allow first step data to process. Then initiate get all image-rating
    var uploadFolderUrl = cgJsData[gid].vars.uploadFolderUrl;

    if(newImageIdsArrayFromUpload){
        try{
            cgJsClass.gallery.indexeddb.getJsonSortValues(uploadFolderUrl,gid,undefined,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,newImageIdsArrayFromUpload);
        }catch(e){

            cgJsClass.gallery.getJson.getSortValuesRequest(uploadFolderUrl,gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);

            console.log('indexeddb for sort values init did not work')
            console.log(e);

        }
    }else{
        jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/"+cgJsData[gid].vars.gidReal+"-gallery-sort-values-tstamp.json", {_: new Date().getTime()}).done(function( data ) {
        }).done(function(tstamp) {

         //   debugger
           // console.trace();

            try{
                cgJsClass.gallery.indexeddb.getJsonSortValues(uploadFolderUrl,gid,tstamp,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);
            }catch(e){
                cgJsClass.gallery.getJson.getSortValuesRequest(uploadFolderUrl,gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);
                console.log('indexeddb for sort values init did not work')
                console.log(e);
            }

        });
    }

}
cgJsClass.gallery.getJson.getSortValuesRequest = function(uploadFolderUrl,gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues){

    setTimeout(function () {
        jQuery.ajax({
            cache: false,
            url: uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/"+cgJsData[gid].vars.gidReal+"-images-sort-values.json",
            dataType: "json",
        }).done(function(data) {
            // do this here!
            // before rating configuration !!!
            // otherwise addCount will be added after every page load
            var tstamp = parseInt(new Date().getTime())/1000;
            cgJsClass.gallery.indexeddb.saveJsonSortValues(gid,data,tstamp);

            cgJsClass.gallery.getJson.setSortingData(gid,data,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);

        });
    },500);

}
cgJsClass.gallery.getJson.getSortValuesFailedProcessingIdsData = function(gid,data,dataFailedProcessingIds,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues){

    this.getSortValuesFailedProcessingIdsDataSetData(gid,data,dataFailedProcessingIds,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,0);

}
cgJsClass.gallery.getJson.getSortValuesFailedProcessingIdsDataSetData = function(gid,data,dataFailedProcessingIds,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,index){

    var realId = dataFailedProcessingIds[index];

    jQuery.ajax({
        cache: false,
        url: cgJsData[gid].vars.uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/image-data/image-data-"+realId+".json",
        dataType: "json",
    }).done(function(dataImage) {

        index = index+1;
        data[realId] = dataImage;

        // then last id was processed or correct 50 times max!
        if(index==dataFailedProcessingIds.length || index==50){
            cgJsClass.gallery.getJson.setSortingData(gid,data,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,true);
        }else{// then do again with next
            cgJsClass.gallery.getJson.getSortValuesFailedProcessingIdsDataSetData(gid,data,dataFailedProcessingIds,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,index);
        }

    });

}
cgJsClass.gallery.getJson.setSortingData = function(gid,data,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,isFailedProcessingIdsCorrected,newImageIdsArrayFromUpload){
    /*        console.trace();
            debugger*/
    if(!isFailedProcessingIdsCorrected){

        // check if some data is NaN because of processing error and the get it from image-data-... then
        var dataFailedProcessingIds = [];

        for(var realId in data){

            if(!data.hasOwnProperty(realId)){
                break;
            }

            for(var property in data[realId]){

                if(!data[realId].hasOwnProperty(property)){
                    break;
                }

                if(isNaN(data[realId][property]) || (!data[realId][property] && data[realId][property]!=0)){
                    dataFailedProcessingIds.push(realId);
                    break;
                }

            }

        }

        if(dataFailedProcessingIds.length){
            this.getSortValuesFailedProcessingIdsData(gid,data,dataFailedProcessingIds,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);
            return;
        }

    }

    // !IMPORTANT: Configure rating of data first:
    for(var realId in data){

        if(!data.hasOwnProperty(realId)){
            break;
        }

        data[realId] = cgJsClass.gallery.dynamicOptions.configureRatingAndCommentsNumbers(gid,realId,data[realId]);

    }

    for(var index in cgJsData[gid].fullImageData){

        if(!cgJsData[gid].fullImageData.hasOwnProperty(index)){
            break;
        }

        var firstKey = Object.keys(cgJsData[gid].fullImageData[index])[0];
        var realId = cgJsData[gid].fullImageData[index][firstKey]['id'];

        for(var key in cgJsData[gid].fullImageData[index][firstKey]){

            if(!cgJsData[gid].fullImageData[index][firstKey].hasOwnProperty(key)){
                break;
            }

            // set only values from file to object!!!!!
            for(var keyInData in data[realId]){

                if(!data[realId].hasOwnProperty(keyInData)){
                    break;
                }

                // set only values from file to object!!!!!
                if(!cgJsData[gid].fullImageData[index][firstKey][keyInData]){
                    cgJsData[gid].fullImageData[index][firstKey][keyInData] = data[realId][keyInData];
                }

            }

        }

    }

    for(var index in cgJsData[gid].fullImageDataFiltered){

        if(!cgJsData[gid].fullImageDataFiltered.hasOwnProperty(index)){
            break;
        }

        var firstKey = Object.keys(cgJsData[gid].fullImageDataFiltered[index])[0];
        var realId = cgJsData[gid].fullImageDataFiltered[index][firstKey]['id'];

        for(var key in cgJsData[gid].fullImageDataFiltered[index][firstKey]){

            if(!cgJsData[gid].fullImageDataFiltered[index][firstKey].hasOwnProperty(key)){
                break;
            }


            // set only values from file to object!!!!!
            for(var keyInData in data[realId]){

                if(!data[realId].hasOwnProperty(keyInData)){
                    break;
                }

                // set only values from file to object!!!!!
                if(!cgJsData[gid].fullImageDataFiltered[index][firstKey][keyInData]){

                    cgJsData[gid].fullImageDataFiltered[index][firstKey][keyInData] = data[realId][keyInData];
                }

            }

        }

    }

    cgJsClass.gallery.vars.isSortingDataAvailable = true;

    cgJsClass.gallery.getJson.getInfo(gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);

}