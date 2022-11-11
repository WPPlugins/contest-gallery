cgJsClass.gallery.sorting.findNewPositionId = function(newData,newKey){

    newKey = parseInt(newKey);

    if(newData[newKey]){
        cgJsClass.gallery.sorting.findNewPositionId(newData,newKey+1);
    }else{
        return newKey;
    }

};
cgJsClass.gallery.sorting.sortByPositionId = function (gid) {

    var data = cgJsClass.gallery.sorting.functions.getDataForEventuallySortReset(gid);

/*    console.log('data');
    console.log(Object.keys(data).length);
    console.log(data);*/

    var newData = {};
    var i = 0;

    var startValue = cgJsClass.gallery.vars.sortingStartValue;
    var lastUnsortedValue;

    for (var key in data){

        if(!data.hasOwnProperty(key)){
            break;
        }

        // check rThumb
        if(data[key]['rThumb']=='90' || data[key]['rThumb']=='270'){
            var Width = data[key]['Width'];
            var Height = data[key]['Height'];
            data[key]['Width'] = Height;
            data[key]['Height'] = Width;
        }

        if(data[key]['PositionNumber'] && data[key]['PositionNumber']!=0){// check startValue at the top, first position number counts and then by id desc
            var newKey = startValue + parseInt(data[key]['PositionNumber']);

            // simply go sure, if saving go wrong, for example same rowids multiple times, then with this image will still appear
            if(newData[newKey]){
                newKey = cgJsClass.gallery.sorting.findNewPositionId(newData,newKey);
            }

        }else{
            // thus who still has no position number appears before position number
            // and cgJsData[gid].vars.rawData is sorted by ID so will be processed from down to up with JavaScript!!!
            // HAS TO BE ALSO DONE IN sortByIdFiltered
            if(!lastUnsortedValue){
                lastUnsortedValue = startValue-1;
                var newKey = lastUnsortedValue;// earlier it was image id, so it for sure like id descend
            }else{
                lastUnsortedValue = lastUnsortedValue-1;// earlier it was image id, so it is for sure like id descend
                var newKey = lastUnsortedValue;
            }

        }

        newData[newKey] = data[key];
        // add real id to new object value, to go sure
        newData[newKey]['id']  = parseInt(key);

        i++;

    }
    return newData;


};
cgJsClass.gallery.sorting.sortByPositionIdFiltered = function (gid) {

    var newObj = {};
    var startValue = 100000;
    var lastUnsortedValue;

    jQuery.each(cgJsData[gid].fullImageDataFiltered, function( index,value ) {

        // index = array index
        // value = object
        // firstKey = object Key
        var firstKey = Object.keys(value)[0]; // objectKey = image ID
        var object = value[firstKey];
        // since 02.2022 sort by id!!!
        var id = firstKey; // objectKey = image ID

        newObj[id] = object;

    });

    return newObj;
};