cgJsClass.gallery.getJson.galleryTstampCheckInit = function (uploadFolderUrl,gid){
    this.galleryTstampCheck(uploadFolderUrl,gid);
    this.galleryTstampCheckIntervallSet(uploadFolderUrl,gid);
}
cgJsClass.gallery.getJson.galleryTstampCheck = function (uploadFolderUrl,gid){

    jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/"+gid+"-gallery-tstamp.json", {_: new Date().getTime()}).done(function( data ) {
    }).done(function(tstamp) {

      //  if(tstamp != cgJsClass.gallery.getJson.lastTstamp){
            cgJsData[gid].vars.lastTstamp = tstamp;
            cgJsClass.gallery.getJson.getImages(uploadFolderUrl,gid,tstamp);
     //   }

    });

}
cgJsClass.gallery.getJson.galleryTstampCheckIntervallSet = function (uploadFolderUrl,gid){

    cgJsClass.gallery.getJson.galleryTstampCheckIntervall = setInterval(function () {
        cgJsClass.gallery.getJson.galleryTstampCheck(uploadFolderUrl,gid);
    },5000);

}
cgJsClass.gallery.getJson.galleryTstampCheckIntervall = null;
cgJsClass.gallery.getJson.lastTstamp = null;
cgJsClass.gallery.getJson.lastTstampSortValues = null;
cgJsClass.gallery.getJson.getImagesOnlyForPreProcessing = function(gid,processedFilesCounter,newImageIdsArrayFromUpload,isCopyUploadToAnotherGallery){

    //jQuery('#cgLdsDualRingDivGalleryHide'+gid).removeClass('cg_hide');
    jQuery.ajax({
        cache: false,
        url: cgJsData[gid].vars.uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/"+cgJsData[gid].vars.gidReal+"-images.json",
        dataType: "json",
    }).done(function(data) {
        cgJsClass.gallery.getJson.imageDataPreProcess(gid,data,false,processedFilesCounter,true,newImageIdsArrayFromUpload,true,isCopyUploadToAnotherGallery);
    });

}
cgJsClass.gallery.getJson.newImageIdsArrayFromUpload = [];
cgJsClass.gallery.getJson.removeImageFromImageData = function(gid,realIdToDelete,isCalledFromUserDeleteAjaxRequest,isCopyUploadToAnotherGallery){

        cgJsData[gid].vars.openedRealId = 0;

       cgJsClass.gallery.function.general.tools.resetGallery(gid);

        // remove from user image ids array
        if(typeof cgJsData[gid].wpUserImageIds != 'undefined'){
            var index = cgJsData[gid].wpUserImageIds.indexOf(realIdToDelete);
            if (index > -1) {
                cgJsData[gid].wpUserImageIds.splice(index, 1);
                cgJsData[gid].vars.imageDataLength = cgJsData[gid].wpUserImageIds.length;
            }
        }

        for(var realId in cgJsData[gid].vars.rawData){

            if(!cgJsData[gid].vars.rawData.hasOwnProperty(realId)){
                break;
            }

            if(realId==realIdToDelete){
                delete cgJsData[gid].vars.rawData[realId];
                cgJsData[gid].vars.mainCGallery.find('#cg_show'+realId).remove();
                break;
            }
        }

        // remove also from possible search data
        for(var realId in cgJsData[gid].fullImageInfoData){

            if(!cgJsData[gid].fullImageInfoData.hasOwnProperty(realId)){
                break;
            }

            if(realId==realIdToDelete){
                delete cgJsData[gid].fullImageInfoData[realId];
                break;
            }

       }

      //  var sliderView = false;

      //  if((cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1) || (cgJsData[gid].options.pro.SliderFullWindow==1)){
          //  sliderView = true;
            if(Object.keys(cgJsData[gid].vars.rawData).length>=1){
                cgJsData[gid].vars.isRemoveImageSliderViewCheck = true;
            }
     //   }

       // if(!sliderView){
            cgJsClass.gallery.views.close(gid);

        cgJsData[gid].vars.mainCGallery.find('.cg-slider-range-container').addClass('cg_hide');
        cgJsData[gid].vars.mainCGdiv.find('#mainCGslider'+gid).find('.cg_show').addClass('cg_hide');
        cgJsData[gid].vars.cgCenterDivAppearenceHelper.removeClass('cg_hide');

        // otherwise show message inner container will not appear centered
            setTimeout(function () {
                cgJsData[gid].vars.mainCGdiv.find('#mainCGslider'+gid).addClass('cg_hide');
            },100);
         //
        //}

        // otherwise random button might unnecessary appear!
        // important also to have it here!!!!
        if(Object.keys(cgJsData[gid].vars.rawData).length==0){
            jQuery('#mainCGdiv'+gid).find('.cg_random_button').addClass('cg_hide');
        }
        else if(Object.keys(cgJsData[gid].vars.rawData).length>0){
            jQuery('#mainCGdiv'+gid).find('.cg_random_button').removeClass('cg_hide');
        }

        cgJsData[gid].vars.imageDataLengthAfterPreProcess = Object.keys(cgJsData[gid].vars.rawData).length;

        cgJsClass.gallery.getJson.imageData(gid,cgJsData[gid].vars.rawData,true,null,true,isCopyUploadToAnotherGallery);

        // then must be from user deleting gallery and all galleries with same real gallery id have to be actualized
        // check if further galleries exists which have to be update user or normal, both ways
        if(isCalledFromUserDeleteAjaxRequest){
            if(String(gid).indexOf('-u')>=0){// then must be user gallery, check for normal gallery then
                var gidToCheck = gid.split('-u')[0];
                // then gallery must be existing
                if(cgJsData[gidToCheck]){
                    cgJsClass.gallery.views.close(gidToCheck);
                    cgJsClass.gallery.getJson.removeImageFromImageData(gidToCheck,realIdToDelete,false,true);// false here important to preserve iteration!!!
                }
                // check if no voting allery exists
                var gidToCheck = gid.split('-u')[0]+'-nv';
                // then gallery must be existing
                if(cgJsData[gidToCheck]){
                    cgJsClass.gallery.views.close(gidToCheck);
                    cgJsClass.gallery.getJson.removeImageFromImageData(gidToCheck,realIdToDelete,false,true);// false here important to preserve iteration!!!
                }
            }
            else if(String(gid).indexOf('-nv')>=0){// then must be no voting gallery, check for normal gallery then
                var gidToCheck = gid.split('-nv')[0];
                // then gallery must be existing
                if(cgJsData[gidToCheck]){
                    cgJsClass.gallery.views.close(gidToCheck);
                    cgJsClass.gallery.getJson.removeImageFromImageData(gidToCheck,realIdToDelete,false,true);// false here important to preserve iteration!!!
                }
                // check if no voting allery exists
                var gidToCheck = gid.split('-nv')[0]+'-u';
                // then gallery must be existing
                if(cgJsData[gidToCheck]){
                    cgJsClass.gallery.views.close(gidToCheck);
                    cgJsClass.gallery.getJson.removeImageFromImageData(gidToCheck,realIdToDelete,false,true);// false here important to preserve iteration!!!
                }
            }
            else if(String(gid).indexOf('-u')==-1 && String(gid).indexOf('-nv')==-1){// then must be normal gallery, check for user gallery then
                var gidToCheck = gid+'-u';
                // then gallery must be existing
                if(cgJsData[gidToCheck]){
                    cgJsClass.gallery.views.close(gidToCheck);
                    cgJsClass.gallery.getJson.removeImageFromImageData(gidToCheck,realIdToDelete,false,true);// false here important to preserve iteration!!!
                }
                // check if no voting gallery exists
                var gidToCheck = gid+'-nv';
                if(cgJsData[gidToCheck]){
                    cgJsClass.gallery.views.close(gidToCheck);
                    cgJsClass.gallery.getJson.removeImageFromImageData(gidToCheck,realIdToDelete,false,true);// false here important to preserve iteration!!!
                }
            }
        }

        if(cgJsData[gid].vars.imageDataLength<1){
            cgJsClass.gallery.getJson.showTextUntilAnImageAdded(gid);
        }

    }
cgJsClass.gallery.getJson.getInfo = function(gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues){

        var uploadFolderUrl = cgJsData[gid].vars.uploadFolderUrl;

        jQuery.ajax({
            cache: false,
            url: uploadFolderUrl+"/contest-gallery/gallery-id-"+cgJsData[gid].vars.gidReal+"/json/"+cgJsData[gid].vars.gidReal+"-images-info-values.json",
            dataType: "json",
        }).done(function(data) {

            cgJsClass.gallery.getJson.setInfo(gid,data,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);

        });

    }
cgJsClass.gallery.getJson.setInfo = function(gid,data,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues){

        for(var realId in cgJsData[gid].vars.rawData){

            if(!cgJsData[gid].vars.rawData.hasOwnProperty(realId)){
                break;
            }

            cgJsClass.gallery.info.collectInfo(gid,realId,data[realId]);
            cgJsData[gid].vars.info[realId] = data[realId];

        }

        cgJsClass.gallery.vars.isInfoDataAvailable = true;

        if(cgJsData[gid].vars.imageDataLengthAfterPreProcess){
            cgJsClass.gallery.sorting.showRandomButtonDelayed(gid,1500);// ALL three big requests has to be done before, image-data, sorting-data, info-data!
        }else{
            //cgJsClass.gallery.views.close(gid);
      //      if(cgJsClass.gallery.vars.fullwindow==gid){
     //           cgJsClass.gallery.views.fullwindow.closeFunction(gid);
//            }
        }

        if(imageDataPassedArgumentsWithoutIsDoNotCheckSortValues){
            imageDataPassedArgumentsWithoutIsDoNotCheckSortValues.push(true);// with push true isDoNotCheckSortValues will be set
            cgJsClass.gallery.getJson.imageData.apply(null,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues);
        }

    }
cgJsClass.gallery.getJson.removeMainCGalleryLoader = function($mainCGdiv){

        // cg_fade_in
        setTimeout(function () {
            $mainCGdiv.find('> .cg-lds-dual-ring-div-gallery-hide-mainCGallery').addClass('cg_hide');
            $mainCGdiv.find('.mainCGallery').removeClass('cg_hide').addClass('cg_fade_in');
        },700);

    }
cgJsClass.gallery.getJson.abortGetJson = function (gid) {

        for(var key in cgJsData[gid].vars.getJson){

            if(!cgJsData[gid].vars.getJson.hasOwnProperty(key)){
                break;
            }

            cgJsData[gid].vars.getJson[key].abort();
        }
        cgJsData[gid].vars.getJson = [];

    }
cgJsClass.gallery.getJson.showGalleryLoader = function (gid) {
        jQuery('#mainCGdivHelperParent'+gid).addClass('cg_display_block');
        jQuery('#cgLdsDualRingDivGalleryHide'+gid).removeClass('cg_hide');
    }
cgJsClass.gallery.getJson.hideGalleryLoader = function (gid) {
            jQuery('#mainCGdivHelperParent'+gid).removeClass('cg_display_block');
            jQuery('#cgLdsDualRingDivGalleryHide'+gid).addClass('cg_hide');
    }
cgJsClass.gallery.getJson.showTextUntilAnImageAdded = function (gid) {
       // console.log(gid);
     //   console.trace();
        cgJsData[gid].vars.isNoImagesAddedInFrontend = true;
        jQuery('#cgShowTextUntilAnImageAdded'+gid).removeClass('cg_hide');
        jQuery('#cgCenterDivAppearenceHelper'+gid).addClass('cg_hide');
        //    if(cgJsData[gid].vars.isOnlyGalleryWinner){
        cgJsData[gid].vars.mainCGdivContainer.removeClass('cg_hide');
        if(!cgJsData[gid].vars.mainCGdiv.find('#cgGalleryViewSortControl'+gid).find('.cg-gallery-upload').length){
            cgJsData[gid].vars.mainCGdiv.find('.cg_header').addClass('cg_hide');
        }
        cgJsData[gid].vars.mainCGdiv.removeClass('cg_hide').show().find('.cg_header').addClass('cg_border_bottom_unset_important');

        if(!cgJsData[gid].vars.mainCGdiv.find('#cgShowTextUntilAnImageAdded'+gid).text().trim().length && cgJsData[gid].options.pro.GalleryUpload != '1'){
            cgJsData[gid].vars.mainCGdiv.addClass('cg_visibility_hidden');
        }
     //   }
    }
cgJsClass.gallery.getJson.hideTextUntilAnImageAdded = function (gid) {
        cgJsData[gid].vars.isNoImagesAddedInFrontend = false;
        jQuery('#cgShowTextUntilAnImageAdded'+gid).addClass('cg_hide');
        //jQuery('#cgCenterDivAppearenceHelper'+gid).removeClass('cg_hide'); not required to do it here
    }
cgJsClass.gallery.getJson.checkCheckControlElements = function (gid){
            if(cgJsData[gid].vars.mainCGdiv.find('#cgGalleryViewSortControl'+gid).find('.cg-gallery-upload').length==0){
                jQuery('#mainCGdivContainer'+gid).addClass('cg_hide');
                cgJsClass.gallery.getJson.hideGalleryLoader(gid);
            }else{
                cgJsData[gid].vars.mainCGdiv.removeClass('cg_hide').show().find('.cg_header').removeClass('cg_hide').find('.cg_gallery_control_element').addClass('cg_hide');
                cgJsClass.gallery.getJson.hideGalleryLoader(gid);
                cgJsData[gid].vars.mainCGdiv.find('.cg-gallery-upload').removeClass('cg_hide');
            }
            jQuery('#mainCGdivHelperParent'+gid).removeClass('cg_display_block');
        }
