cgJsClass.gallery.getJson.imageData = function (gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload,isDoNotCheckSortValues) {//if isDoNotCheckSortValues, then must be sorted and everything is fine

    if(calledFromUpload){// might happen in case of showTextUntilAnImageAdded
        cgJsData[gid].vars.mainCGdiv.removeClass('cg_visibility_hidden');
    }

    //var imageDataPassedArgumentsWithoutIsDoNotCheckSortValues= [gid,data,calledFromUpload,processedFilesCounter,isOpenedPage,isCopyUploadToAnotherGallery,newImageIdsArrayFromUpload];

    var $ = cgJsClass.gallery.vars.jQuery;
    var $mainCGdiv = cgJsData[gid].vars.mainCGdiv;

    cgJsData[gid].vars.mainCGdiv.find('.cg-no-images-found-container').addClass('cg_hide');

    cgJsData[gid].vars.imageDataLength = Object.keys(cgJsData[gid].vars.rawData).length;
    var HideUntilVote = cgJsData[gid].options.general.HideUntilVote;
    //debugger
    if(!cgJsData[gid].vars.sorting){// important: set general here at beginning if not set! Check if not set important!
        cgJsData[gid].vars.sorting = 'date-desc';
    }

    if(cgJsData[gid].vars.isUserGallery){
        if(cgJsData[gid].options.pro.PreselectSort=='custom'){// no custom in user gallery, might be included when new gallery created, correction here, might be already set in galleries
            cgJsData[gid].options.pro.PreselectSort='date_descend';
        }
    }

    // this condition should not happen typically. Some kind of PreselectSort is always enabled.
    if(!cgJsData[gid].options.pro.PreselectSort){// that should normally not happen! To go sure date-desc, because must be old gallery then
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_descend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("date-desc");
        }
        cgJsData[gid].vars.sorting = 'date-desc';
        cgJsData[gid].options.pro.PreselectSort='date_descend';
    }else if(cgJsData[gid].options.pro.PreselectSort=='custom'){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_custom').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("custom");
        }
        cgJsData[gid].vars.sorting = 'custom';
    }else if(cgJsData[gid].options.pro.PreselectSort=='date_descend'){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_descend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("date-desc");
        }
        cgJsData[gid].vars.sorting = 'date-desc';
    }else if(cgJsData[gid].options.pro.PreselectSort=='date_ascend'){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_date_ascend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("date-asc");
        }
        cgJsData[gid].vars.sorting = 'date-asc';
    }else if(cgJsData[gid].options.pro.PreselectSort=='comments_descend' && cgJsData[gid].options.general.AllowComments>=1){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_comments_descend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("comment-desc");
        }
        cgJsData[gid].vars.sorting = 'comments-desc';
    }else if(cgJsData[gid].options.pro.PreselectSort=='comments_ascend' && cgJsData[gid].options.general.AllowComments>=1){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_comments_ascend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("comment-asc");
        }
        cgJsData[gid].vars.sorting = 'comments-asc';
    }else if(cgJsData[gid].options.pro.PreselectSort=='rating_descend' && cgJsData[gid].options.general.AllowRating && HideUntilVote == 0){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_descend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("rate-desc");
        }
        cgJsData[gid].vars.sorting = 'rating-desc';
    }else if(cgJsData[gid].options.pro.PreselectSort=='rating_ascend' && cgJsData[gid].options.general.AllowRating && HideUntilVote == 0){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_ascend').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("rate-asc");
        }
        cgJsData[gid].vars.sorting = 'rating-asc';
    }else if(cgJsData[gid].options.pro.PreselectSort=='rating_sum_descend' && cgJsData[gid].options.general.AllowRatingDynamic && HideUntilVote == 0){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_descend_sum').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("rate-sum-desc");
        }
        cgJsData[gid].vars.sorting = 'rating-desc-sum';
    }else if(cgJsData[gid].options.pro.PreselectSort=='rating_sum_ascend' && cgJsData[gid].options.general.AllowRatingDynamic && HideUntilVote == 0){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_rating_ascend_sum').length){
            $mainCGdiv.find('#cg_select_order'+gid).val("rate-sum-asc");
        }
        cgJsData[gid].vars.sorting = 'rating-asc-sum';
    }

    if(cgJsData[gid].options.general['RandomSort']=='1' || cgJsData[gid].options.pro.PreselectSort=='random'){
        if($mainCGdiv.find('#cg_select_order'+gid).find('.cg_random_sort').length){
            // only if random option exists
            $mainCGdiv.find('#cg_select_order'+gid).val("random");
        }
        cgJsData[gid].vars.sorting='random';
    }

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

    if(calledFromUpload!==true && !cgJsClass.gallery.vars.isAnotherGidVariantAvailableAndWillBeOpened && !cgJsClass.gallery.vars.someImageAlreadyOpened){
        if (location.href.indexOf('#!gallery') > -1) {

            var obj = cgJsClass.gallery.hashchange.getRealIdAndGid(isOpenedPage);
            realId = obj['realId'];
            var gidToCompare = obj['gid'];

            if(gidToCompare==gid){
                cgJsClass.gallery.vars.someImageAlreadyOpened = true;
                cgJsData[gid].vars.openedRealId = realId;
                cgJsData[gid].vars.openedRealIdAfterUploadOrOnPageLoad = realId;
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
                    cgJsData[gid].vars.openedRealIdAfterUploadOrOnPageLoad = realId;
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
        // DO NOT REMOVE!!!!
        // will be clicked in logic processing then
        cgJsData[gid].vars.openedRealId = cgJsClass.gallery.getJson.newImageIdsArrayFromUpload[cgJsClass.gallery.getJson.newImageIdsArrayFromUpload.length - 1];
        cgJsData[gid].vars.openedRealIdAfterUploadOrOnPageLoad = cgJsData[gid].vars.openedRealId;
        realId = cgJsData[gid].vars.openedRealId ;
        cgJsClass.gallery.getJson.newImageIdsArrayFromUpload = [];//reset then
    }

        //       debugger
        // has to be done one time here before
        cgJsClass.gallery.sorting.initSort(gid);
    //console.trace();
    //debugger
        var step = 1;

        // Cut data here or something like this if data length higher then PicsPerSite
        if(lengthKeys > PicsPerSite){
            if(realId==0){
                var step = cgJsClass.gallery.dynamicOptions.checkIfStepClick(gid);
            }else{
                var step = cgJsClass.gallery.dynamicOptions.getCurrentStep(gid,cgJsData[gid].vars.openedRealId);
            }
        }else{
            cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container_bottom').remove();
        }

       cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,step,true,lazy,gid,openPage,calledFromUpload,false,isCopyUploadToAnotherGallery);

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

};