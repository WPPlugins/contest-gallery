cgJsClass.gallery.function.general.getJsonImageData = function (gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload,isDoNotCheckSortValues) {//if isDoNotCheckSortValues, then must be sorted and everything is fine

    if(calledFromUpload){// might happen in case of showTextUntilAnImageAdded
        cgJsData[gid].vars.mainCGdiv.removeClass('cg_visibility_hidden');
    }

    // then must be first file added
    if(calledFromUpload && (!cgJsData[gid].vars.rawData || Object.keys(cgJsData[gid].vars.rawData).length==0)){
        cgJsData[gid].vars.rawData = data;
        cgJsData[gid].vars.rawDataPreProcessed = jQuery.extend(true,{}, data);
    }

    var imageDataPassedArgumentsWithoutIsDoNotCheckSortValues= [gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload];

    var $ = cgJsClass.gallery.vars.jQuery;
    var $mainCGdiv = cgJsData[gid].vars.mainCGdiv;

    //rawData can be set already here
    if(calledFromUpload){// then rawData and rawDataPreprocessed already exists
        for(realId in data){if(!data.hasOwnProperty(realId)){break;}
            if(!cgJsData[gid].vars.rawData[realId]){
                cgJsData[gid].vars.rawData[realId] = data[realId];
                cgJsData[gid].vars.rawDataPreProcessed[realId] = jQuery.extend(true,{}, data[realId]);
            }
        }
    }

    if(!cgJsData[gid].vars.rawDataPreProcessed){
        cgJsData[gid].vars.rawData = data;
    }

    if(!cgJsData[gid].vars.queryDataArrayDone){
        for(realId in cgJsData[gid].vars.queryDataArray){
            if(!cgJsData[gid].vars.queryDataArray.hasOwnProperty(realId)){
                break;
            }
            if(cgJsData[gid].vars.queryDataArray[realId].Exif && cgJsData[gid].vars.rawData && cgJsData[gid].vars.rawData[realId]){
                cgJsData[gid].vars.rawData[realId].Exif = cgJsData[gid].vars.queryDataArray[realId].Exif;
            }
            if(cgJsData[gid].vars.queryDataArray[realId].MultipleFiles &&  cgJsData[gid].vars.rawData && cgJsData[gid].vars.rawData[realId]){
                cgJsData[gid].vars.rawData[realId].MultipleFilesParsed = cgJsData[gid].vars.queryDataArray[realId].MultipleFiles;
            }
        }
        cgJsData[gid].vars.queryDataArrayDone = true;
    }

    if(!cgJsData[gid].vars.rawDataPreProcessed){
        cgJsData[gid].vars.rawDataPreProcessed = jQuery.extend(true,{}, data);
        //console.log('cgJsData[gid].vars.rawDataPreProcessed')
        //console.log(cgJsData[gid].vars.rawDataPreProcessed)
    }

    if(!cgJsData[gid].vars.setSelectedFileDataIfMultipleFilesOrExifDone || calledFromUpload){
        for(realId in cgJsData[gid].vars.rawData){
            if(!cgJsData[gid].vars.rawData.hasOwnProperty(realId)){
                break;
            }
            cgJsClass.gallery.views.singleViewFunctions.setSelectedFileDataIfMultipleFilesOrExif(gid,realId);
        }
        cgJsData[gid].vars.setSelectedFileDataIfMultipleFilesOrExifDone = true;
    }

    cgJsData[gid].vars.imageDataLength = Object.keys(cgJsData[gid].vars.rawData).length;
    var HideUntilVote = cgJsData[gid].options.general.HideUntilVote;

    if(!cgJsData[gid].vars.sorting){// important: set general here at beginning if not set! Check if not set important!
        cgJsData[gid].vars.sorting = 'date-desc';
    }

    // check first if might be another order
    //  if(cgJsData[gid].options.general.AllowSort==1){ // sort check can be without allow sort and with preselect

    if(cgJsData[gid].vars.sortingLastSelected){// then take last selected by user!

        var valueForPreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sortingLastSelected);
        cgJsData[gid].options.pro.PreselectSort = valueForPreselectSort;

    }

    var preselect = cgJsData[gid].options.pro.PreselectSort;

    cgJsData[gid].vars.sorting = 'date-desc';

    if((cgJsData[gid].vars.isOnlyGalleryNoVoting && !cgJsData[gid].vars.RatingVisibleForGalleryNoVoting) && (preselect=='rating_descend' || preselect=='rating_ascend' || preselect=='rating_descend_average' || preselect=='rating_ascend_average' || preselect=='rating_sum_ascend' || preselect=='rating_sum_descend')){

        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_descend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("1");
        }

        cgJsData[gid].vars.sorting = 'date-desc';

    }else{

        if(!cgJsData[gid].options.pro.PreselectSort || !cgJsData[gid].options.pro.PreselectSort=='date_descend'){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_descend').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("1");
            }
            cgJsData[gid].vars.sorting = 'date-desc';
        }else if(cgJsData[gid].options.pro.PreselectSort=='date_ascend'){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_ascend').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("2");
            }
            cgJsData[gid].vars.sorting = 'date-asc';
        }else if(cgJsData[gid].options.pro.PreselectSort=='comments_descend' && cgJsData[gid].options.general.AllowComments>=1){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_comments_descend').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("3");
            }
            cgJsData[gid].vars.sorting = 'comments-desc';
        }else if(cgJsData[gid].options.pro.PreselectSort=='comments_ascend' && cgJsData[gid].options.general.AllowComments>=1){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_comments_ascend').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("4");
            }
            cgJsData[gid].vars.sorting = 'comments-asc';
        }else if(cgJsData[gid].options.pro.PreselectSort=='rating_descend' && cgJsData[gid].options.general.AllowRating && HideUntilVote == 0){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_descend').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("5");
            }
            cgJsData[gid].vars.sorting = 'rating-desc';
        }else if(cgJsData[gid].options.pro.PreselectSort=='rating_ascend' && cgJsData[gid].options.general.AllowRating && HideUntilVote == 0){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_ascend').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("6");
            }
            cgJsData[gid].vars.sorting = 'rating-asc';
        }else if(cgJsData[gid].options.pro.PreselectSort=='rating_descend_average' && cgJsData[gid].options.general.AllowRatingDynamic && HideUntilVote == 0){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_descend_average').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("8");
            }
            cgJsData[gid].vars.sorting = 'rating-desc-average';
        }else if(cgJsData[gid].options.pro.PreselectSort=='rating_ascend_average' && cgJsData[gid].options.general.AllowRatingDynamic && HideUntilVote == 0){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_ascend_average').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("9");
            }
            cgJsData[gid].vars.sorting = 'rating-asc-average';
        }else if(cgJsData[gid].options.pro.PreselectSort=='rating_sum_descend' && cgJsData[gid].options.general.AllowRatingDynamic && HideUntilVote == 0){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_descend_sum').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("10");
            }
            cgJsData[gid].vars.sorting = 'rating-desc-sum';
        }else if(cgJsData[gid].options.pro.PreselectSort=='rating_sum_ascend' && cgJsData[gid].options.general.AllowRatingDynamic && HideUntilVote == 0){
            if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_ascend_sum').length){
                $mainCGdiv.find('#cg_select_order'+gid).val("11");
            }
            cgJsData[gid].vars.sorting = 'rating-asc-sum';
        }

    }

    if(cgJsData[gid].options.general['RandomSort']=='1' || cgJsData[gid].vars.sortingLastSelected=='random'){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_random_sort').length){
            // only if random option exists
            $mainCGdiv.find('#cg_select_order'+gid).val("7");
        }

        cgJsData[gid].vars.sorting='random';
        cgJsData[gid].vars.sortingLastSelected='random';// then must be page load random at beginning and will be in future if sort select button not available
    }

    // new! Since 09 July 2020!
    // this has to be done after sorting is setted above!
    // sort values firsT!!! Then data will be get, and better for processing with many images!!!
    if(!isDoNotCheckSortValues){// then check if values have to be sorted
        // this here has to be done one time before to create full imageDataFiltered properly
        var newData = cgJsClass.gallery.sorting.sortByRowId(gid,true,true);
        cgJsData[gid].image = cgJsClass.gallery.sorting.desc(newData);
        cgJsData[gid].fullImageData = cgJsData[gid].image;
        cgJsData[gid].fullImageDataFiltered = cgJsData[gid].image;
        cgJsClass.gallery.getJson.getSortValuesTstamp(gid,imageDataPassedArgumentsWithoutIsDoNotCheckSortValues,newImageIdsArrayFromUpload);
        return;
    }
    //    }

    // ELEMENTS CONTROL HERE

    var lengthKeys = Object.keys(data).length;

    if(lengthKeys==0){
        cgJsClass.gallery.getJson.checkCheckControlElements(gid);
        cgJsClass.gallery.getJson.showTextUntilAnImageAdded(gid);
        if(cgJsClass.gallery.vars.fullwindow){
            cgJsData[gid].vars.mainCGdivContainer.removeClass('cg_hide');// have to be done extra in this case!
            cgJsClass.gallery.views.fullwindow.closeFunction(gid,false,false,true);
            cgJsClass.gallery.getJson.checkCheckControlElements(gid);
        }
        return;
    }

    cgJsData[gid].vars.mainCGdiv.find('.cg_gallery_control_element').each(function () {

        if($(this).hasClass('cg-center-image-fullwindow') && cgJsClass.gallery.vars.fullwindow){// if full window show full window button has not to be shown
            return;
        }else if($(this).hasClass('cg_random_button')){
            return;
        }else if($(this).hasClass('cg-lds-dual-ring')){
            return;
        }
        else{
            $(this).removeClass('cg_hide');
        }

    });

    var lazy = false;
    var openPage = true;

    var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);
    var $mainCGallery = cgJsData[gid].vars.mainCGallery;
    var realId = 0;

    var sliderView = false;

    if(cgJsData[gid].vars.currentLook=='slider'){
        sliderView = true;
    }

    cgJsClass.gallery.views.checkOrderGallery(gid);

    if(cgJsData[gid].options.general.FullSizeImageOutGallery==1 || cgJsData[gid].options.general.OnlyGalleryView==1){
        cgJsData[gid].vars.mainCGallery.addClass('cg_only_gallery_view');
    }

    if(calledFromUpload === true){

        if(sliderView==false){
            openPage = false;
        }

        // steps will be set here
        if(lengthKeys > PicsPerSite){

            // remove images and imageObject if more then in a step
            if($mainCGdiv.find('.cg_further_images[data-cg-step="1"]').hasClass('cg_further_images_selected')){
                lazy = true;
                for(var i = 1; i <= processedFilesCounter; i++){
                    var nthChildToRemove = PicsPerSite-i+2;

                    $mainCGallery.find('.cg_show:nth-child('+nthChildToRemove+')').remove();
                }
            }else{
                $mainCGdiv.removeClass('cg_further_images_selected').find('.cg_further_images:first-child').click();
            }

        }

        for(var property in cgJsData[gid].imageObject){

            if(!cgJsData[gid].imageObject.hasOwnProperty(property)){
                break;
            }

            cgJsData[gid].imageObject[property].addClass('cg_hide');
        }

        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_descend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("1");
        }

    }

    // reset here
    cgJsData[gid].vars.openedRealId = 0;

    if(calledFromUpload!==true && !cgJsClass.gallery.vars.isAnotherGidVariantAvailableAndWillBeOpened && !cgJsClass.gallery.vars.someImageAlreadyOpened){
        if (location.href.indexOf('#!gallery') > -1) {

            var obj = cgJsClass.gallery.hashchange.getRealIdAndGid(isOpenedPage);
            realId = obj['realId'];
            var gidToCompare = obj['gid'];

            if(gidToCompare==gid){
                cgJsClass.gallery.vars.someImageAlreadyOpened = true;
                cgJsData[gid].vars.openedRealId = realId;
                if(typeof data[realId] != 'undefined'){
                    cgJsClass.gallery.hashchange.realId = realId;
                }
            }else{
                var isAnotherGidVariantAvailableAndWillBeOpened = false;
                if(gidToCompare+'-u'==gid){
                    isAnotherGidVariantAvailableAndWillBeOpened = true;
                }else if(gidToCompare+'-w'==gid){
                    isAnotherGidVariantAvailableAndWillBeOpened = true;
                }else if(gidToCompare+'-nv'==gid){
                    isAnotherGidVariantAvailableAndWillBeOpened = true;
                }
                cgJsClass.gallery.vars.isAnotherGidVariantAvailableAndWillBeOpened = isAnotherGidVariantAvailableAndWillBeOpened;
                
                if(isAnotherGidVariantAvailableAndWillBeOpened){
                    cgJsClass.gallery.vars.someImageAlreadyOpened = true;
                    cgJsData[gid].vars.openedRealId = realId;
                    if(typeof data[realId] != 'undefined'){// top gallery will be always opened, if realId in the gallery exists
                        cgJsClass.gallery.hashchange.realId = realId;
                    }
                }
            }

        }
    }

    // show loader, loader will be removed in logic (view) functions
    if(PicsPerSite>10){
        $mainCGdiv.find('.cg-lds-dual-ring-div-gallery-hide-mainCGallery').removeClass('cg_hide');
    }
    $mainCGdiv.find('.mainCGallery').addClass('cg_hidden');// WILL BE REMOVED IN LOGIC FUNCTION
    $mainCGdiv.css('display','block').removeClass('cg_hide');

    // set opened real id here first
    if(calledFromUpload && cgJsClass.gallery.getJson.newImageIdsArrayFromUpload.length){
        // will be clicked in logic processing then
        cgJsData[gid].vars.openedRealId = cgJsClass.gallery.getJson.newImageIdsArrayFromUpload[cgJsClass.gallery.getJson.newImageIdsArrayFromUpload.length - 1];
        realId = cgJsData[gid].vars.openedRealId ;
        cgJsClass.gallery.getJson.newImageIdsArrayFromUpload = [];//reset then
    }

    if(isDoNotCheckSortValues){// then everything must be sorted already and can go on
        //       debugger
        // has to be done one time here before
        cgJsClass.gallery.sorting.initSort(gid);

        // Cut data here or something like this if data length higher then PicsPerSite
        if(lengthKeys > PicsPerSite){
            if(realId==0){
                var step = cgJsClass.gallery.dynamicOptions.checkIfStepClick(gid);
            }else{
                var step = cgJsClass.gallery.dynamicOptions.getCurrentStep(gid,cgJsData[gid].vars.openedRealId);
            }
        }

        if(!calledFromUpload){// since 07.10.2020 willl be not done if calledFromUpload, because categories data reset is done in imageDataPreProcess
            var processingInitated = cgJsClass.gallery.categories.checkAndSetCategoriesAfterUploadIfNecessary(gid,data,newImageIdsArrayFromUpload);
        }

        // third parameter true initStepChange makes initOrder and initLogic later
        if(!processingInitated){
            cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,step,true,lazy,gid,openPage,calledFromUpload,false,isCopyUploadToAnotherGallery);
        }

    }

    // ELEMENTS CONTROL HERE --- END


    // ELEMENTS CONTROL HERE

    cgJsClass.gallery.hover.init(jQuery);

    // Get rating and data for the rest of fullImaeData, needed later because of sorting
    if(lengthKeys > PicsPerSite){
        //cgJsClass.gallery.dynamicOptions.getRatingAndCommentsFullImageData(gid);
        //cgJsClass.gallery.dynamicOptions.getInfoAndCategoriesFullImageData(gid);
    }else{
        cgJsClass.gallery.sorting.showRandomButtonInstantly(gid);
    }

    //  cgJsClass.gallery.views.fullwindow.checkIfGalleryAlreadyFullWindow(gid);

    cgJsClass.gallery.getJson.hideGalleryLoader(gid);
    cgJsClass.gallery.getJson.hideTextUntilAnImageAdded(gid);
    cgJsClass.gallery.categories.checkIfShowMoreForCatAreaRequired(gid);
    //      if(!calledFromUpload){// no requirement to check if called from upload!

    var isVisibleCGheader = cgJsClass.gallery.views.functions.checkHeader(gid);
    cgJsClass.gallery.views.functions.checkIfGalleryContainerCanBeDisplayed(gid,isVisibleCGheader);
    //  }

    // prüfen ob die unteren steps auch agezeigt werden sollen
    setTimeout(function () {
        cgJsClass.gallery.views.cloneFurtherImagesStep(gid,true);
    },500);

    // ELEMENTS CONTROL HERE --- END

    if(!isDoNotCheckSortValues){
        cgJsClass.gallery.getJson.getSortValuesTstamp(gid);
    }else{
        // give padding to last mainCGdivContainer, so appearence of slide out 5 star rating appears normal
        var $lastMainCGdivContainer = $('body').find('.mainCGdivContainer').last();

        var lastMainCGdivContainerGid = $lastMainCGdivContainer.attr('data-cg-gid');

        if(lastMainCGdivContainerGid){
            if(cgJsData[lastMainCGdivContainerGid]){
                if(
                    cgJsData[gid].options.general.AllowRatingDynamic && !cgJsData[lastMainCGdivContainerGid].vars.isOnlyGalleryNoVoting ||
                    cgJsData[gid].options.general.AllowRatingDynamic && (cgJsData[lastMainCGdivContainerGid].vars.isOnlyGalleryNoVoting && cgJsData[gid].vars.RatingVisibleForGalleryNoVoting)
                ){
                    //$lastMainCGdivContainer.addClass('cg_padding_bottom_110');
                }

                var heightDifference = $(document).height()-($lastMainCGdivContainer.offset().top+$lastMainCGdivContainer.height());

                if(heightDifference<400){
                    //$lastMainCGdivContainer.addClass('cg_padding_bottom_200');
                }

            }
        }
    }

};