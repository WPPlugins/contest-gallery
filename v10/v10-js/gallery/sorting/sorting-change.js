cgJsClass.gallery.sorting.change = function () {
    jQuery(document).on( "change", ".cg_select_order", function(){

        //console.trace();

        var gid = jQuery(this).closest('.mainCGdiv').attr('data-cg-gid');

        var $element = jQuery(this);

        if(cgJsClass.gallery.function.general.tools.setWaitingForValues(gid,$element,'change')){
            return;
        }

        /*
                if(cgJsData[gid].vars.showCategories){
                    cgJsClass.gallery.categories.resetCategoriesCheckedStatusAfterUploadBeforeSorting(gid);
                    cgJsData[gid].vars.mainCGdiv.find('#cgCatSelectArea'+gid+' .cg_select_cat_label').addClass('cg_cat_checkbox_unchecked');
                    for(var categoryId in cgJsData[gid].vars.categories){if(!cgJsData[gid].vars.categories.hasOwnProperty(categoryId)){break;}
                        cgJsData[gid].vars.categories[categoryId]['Checked'] = true;
                    }
                }

                if(cgJsData[gid].options.pro.Search==1 && cgJsData[gid].vars.mainCGdiv.find('.cg_search_input').length){
                    // reset search here then
                    // will be reseted since 19.1.0 because of custom complexity in the moment
                    cgJsData[gid].vars.mainCGdiv.find('.cg_search_input').val('');
                    cgJsClass.gallery.function.search.inputProcess(cgJsData[gid].vars.mainCGdiv.find('.cg_search_input').first());
                    cgJsClass.gallery.vars.hasToAppend = true;
                }
        */

        // important! will always done when has to append
        cgJsClass.gallery.vars.hasToAppend = true;

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='slider'){
            sliderView = true;
        }

        if(cgJsData[gid].vars.currentLook=='blog'){
            cgJsClass.gallery.blogLogic.reset(gid);
        }

        // falls ein Bild geöffnet ist, muss alles zurückgesetzt werden!!!!
        if(cgJsData[gid].vars.openedRealId>0 && cgJsData[gid].vars.currentLook!='blog'){
            cgJsClass.gallery.views.close(gid);
        }

        cgJsData[gid].vars.openedRealId = 0;

        if(jQuery(this).find('.cg_custom').prop('selected')==true){
            cgJsData[gid].vars.sorting='custom';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }

        if(jQuery(this).find('.cg_date_descend').prop('selected')==true){
            cgJsData[gid].vars.sorting='date-desc';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }

        if(jQuery(this).find('.cg_date_ascend').prop('selected')==true){
            cgJsData[gid].vars.sorting='date-asc';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }

        if(jQuery(this).find('.cg_rating_descend').prop('selected')==true){
            cgJsData[gid].vars.sorting='rating-desc';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }
        if(jQuery(this).find('.cg_rating_ascend').prop('selected')==true){
            cgJsData[gid].vars.sorting='rating-asc';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }
        if(jQuery(this).find('.cg_rating_descend_sum').prop('selected')==true){
            cgJsData[gid].vars.sorting='rating-desc-sum';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }
        if(jQuery(this).find('.cg_rating_ascend_sum').prop('selected')==true){
            cgJsData[gid].vars.sorting='rating-asc-sum';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }

        if(jQuery(this).find('.cg_comments_descend').prop('selected')==true){
            cgJsData[gid].vars.sorting='comments-desc';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }
        if(jQuery(this).find('.cg_comments_ascend').prop('selected')==true){
            cgJsData[gid].vars.sorting='comments-asc';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }

        if(jQuery(this).find('.cg_random_sort').prop('selected')==true){
            cgJsData[gid].vars.sorting='random';
            cgJsData[gid].options.pro.PreselectSort = cgJsClass.gallery.function.general.tools.getValueForPreselectSort(cgJsData[gid].vars.sorting);
            cgJsClass.gallery.sorting.initSort(gid,false,false,true);
        }

        // !important, will be proccessed later
        // will be processed later
        var fullData = cgJsData[gid].fullImageDataFiltered;
        var length = Object.keys(fullData).length;

        var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);

        cgJsData[gid].vars.mainCGdiv.find('.cg-no-images-found-container').addClass('cg_hide');

        // Cut data here or something like this if data length higher then PicsPerSite
        if(length > PicsPerSite){

            cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(
                jQuery,1,true,false,gid,
                undefined,undefined,undefined,undefined,false,fullData
            );

            //  var step = cgJsClass.gallery.dynamicOptions.checkIfStepClick();
            //cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,step,true,false,gid);
            cgJsClass.gallery.vars.hasToAppend = false;

            return;

        }else{
            //   jQuery('#mainCGallery'+gid).find('.cg_show').remove();// Absolut wichtig für Thumb view! Sonst Width problem!
        }

        if(cgJsData[gid].vars.currentLook=='row'){
            cgJsClass.gallery.rowLogic.init(jQuery,gid);
        }

        if(cgJsData[gid].vars.currentLook=='height'){
            cgJsClass.gallery.heightLogic.init(jQuery,gid);
        }

        if(cgJsData[gid].vars.currentLook=='thumb'){
            cgJsClass.gallery.thumbLogic.init(jQuery,gid);
        }

        if(cgJsData[gid].vars.currentLook=='slider'){
            jQuery('#mainCGdiv'+gid).find('#mainCGslider'+gid).find('.cg_show').remove();
            cgJsClass.gallery.thumbLogic.init(jQuery,gid,null,null,true,null,null,true);
        }

        if(cgJsData[gid].vars.currentLook=='blog'){
            cgJsClass.gallery.blogLogic.init(jQuery,gid,null,null,null,true);
        }

        cgJsClass.gallery.vars.hasToAppend = false;

    });
};