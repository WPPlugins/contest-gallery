cgJsClass.gallery.info.setInfo = function (realId,gid,setInfoSingleView,arrIndex,data,firstLoad,collectInfo) {

    var cgCenterDiv = cgJsData[gid].vars.cgCenterDiv;
    cgCenterDiv.find('.cg-top-bottom-arrow').addClass('cg_hide');// wichtig! ansonsten arrows kurz über dem Bild zu sehen!

    if(data==null){
        data = [];
    }

    var infoSetDone = false;
    if (Object.keys(data).length > 0) {

        infoSetDone=true;

        cgJsData[gid].vars.info[realId] = data;

        cgJsClass.gallery.info.collectInfo(gid,realId,data);

        // set info in gallery for SEO

        if(typeof cgJsData[gid].imageObject[realId] != 'undefined'){

            var imageObject = cgJsData[gid].imageObject[realId];

            for(var fieldId in data){

                imageObject.find('figcaption').append(jQuery('<h4>'+data[fieldId]['field-title']+'</h4>'));
                imageObject.find('figcaption').append(jQuery('<p>'+data[fieldId]['field-content']+'</p>'));
                imageObject.find('figcaption').append(jQuery('<hr>'));

            }

            // set title tag
            if(cgJsData[gid].options.visual['Field2IdGalleryView']>=1){
                if(typeof data[cgJsData[gid].options.visual['Field2IdGalleryView']] == 'object'){
                    if(typeof data[cgJsData[gid].options.visual['Field2IdGalleryView']]['field-content'] != 'undefined'){
                        imageObject.find('.cg_append').attr('title',data[cgJsData[gid].options.visual['Field2IdGalleryView']]['field-content']);
                    }else{
                        imageObject.find('.cg_append').attr('title','');
                    }
                }else{
                    imageObject.find('.cg_append').attr('title','');
                }
            }

        }

        // set info in gallery for SEO --- END.vars.info
        if(collectInfo!==true){
            cgJsClass.gallery.info.setInfoGalleryView(realId,gid,arrIndex,firstLoad);
        }

        if(setInfoSingleView == true){
            cgJsClass.gallery.views.setInfoSingleImageView(realId,gid,true);
        }


        return;

    }
    else{

        cgJsData[gid].vars.info[realId] = null;
        cgJsData[gid].fullImageInfoData[realId] = null;

        cgJsClass.gallery.info.collectInfo(gid,realId,data);

        // set title tag
        if(cgJsData[gid].options.visual['Field2IdGalleryView']>=1){
            if(typeof cgJsData[gid].imageObject[realId] != 'undefined'){
                var imageObject = cgJsData[gid].imageObject[realId];
                imageObject.find('.cg_append').attr('title','');
            }
        }

    }

    if(cgJsData[gid].options.visual['Field1IdGalleryView']==cgJsData[gid].vars.categoriesUploadFormId && infoSetDone==false && firstLoad != true){
        cgJsClass.gallery.info.setInfoGalleryView(realId,gid,arrIndex);
        return;
    }

};