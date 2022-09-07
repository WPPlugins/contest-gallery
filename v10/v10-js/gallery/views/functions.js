cgJsClass.gallery.views.functions = {
    checkAndAppendFromSliderToGallery: function ($mainCGallery,$mainCGslider) {

        var appendNew = false;

        if($mainCGallery.find('> .cg_show').length<1){// then must come from slider look
            //  $('#mainCGallery'+gid).addClass('cg_hidden');
            $mainCGslider.find('.cg_show').appendTo($mainCGallery);
            appendNew = true;
        }

        return appendNew;

    },
    appendAndRemoveImagesInSlider: function (gid,value,maximumVisibleImagesInSlider,$mainCGslider,isFromSlide) {

        // then no need that slider will be moved!
        if(Object.keys(cgJsData[gid].image).length<=cgJsData[gid].vars.maximumVisibleImagesInSlider){
            return;
        }

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='slider'){
            sliderView = true;
        }

        if(sliderView){

            value = parseInt(value);
            maximumVisibleImagesInSlider = parseInt(maximumVisibleImagesInSlider);

            var halfMinusOneOfVisibleImages = Math.floor(maximumVisibleImagesInSlider/2);
            var preAppend = false;
            var prePositionAtBeginning = false;
            if(value>halfMinusOneOfVisibleImages){// then has to be centered
                preAppend = true;
            }

            for(var index in cgJsData[gid].image){
                if(!cgJsData[gid].image.hasOwnProperty(index)){
                    break;
                }
                index = parseInt(index);
                var firstKey = Object.keys(cgJsData[gid].image[index])[0];
                var valueToCheck = value+maximumVisibleImagesInSlider;

                // needs to be checked! If many images are loaded imageObject might not be created!
                // maybe not required
                if(cgJsData[gid].image[index][firstKey].imageObject){
                    if(preAppend && index>=value-halfMinusOneOfVisibleImages && index<=value+halfMinusOneOfVisibleImages){
                        cgJsData[gid].image[index][firstKey].imageObject.removeClass('cg_fade_in').appendTo($mainCGslider);
                    }
                    else if((value<=halfMinusOneOfVisibleImages && index<=halfMinusOneOfVisibleImages) || (value<=halfMinusOneOfVisibleImages && index<maximumVisibleImagesInSlider)){
                        cgJsData[gid].image[index][firstKey].imageObject.removeClass('cg_fade_in').appendTo($mainCGslider);
                    }
                    else if((index>=value && index<valueToCheck)){// then value must be 0
                        cgJsData[gid].image[index][firstKey].imageObject.removeClass('cg_fade_in').appendTo($mainCGslider);
                    }else{
                        cgJsData[gid].image[index][firstKey].imageObject.remove();
                    }
                }

            }

            if(!isFromSlide){
                cgJsData[gid].vars.cgSliderRange.slider('value',value);
            }

        }



    },
    destroyRangeSlider: function (gid) {

        if(cgJsData[gid].vars.cgSliderRange){
            try{// put this in try and catch if not initalized error
                cgJsData[gid].vars.cgSliderRange.slider( "destroy" );// destroy before creating new
            }catch(error){

            }
            cgJsData[gid].vars.cgSliderRange.remove();
        }

    },
    resetHeader: function(gid){
        var $cgHeader = cgJsData[gid].vars.mainCGdiv.find('.cg_header');
        $cgHeader.addClass('cg_hide');// cg_hide will be removed later in .checkHeader() and height will set to 0
        $cgHeader.find('#cgCatSelectAreaContainer'+gid).removeClass('cg_hide');
        $cgHeader.find('#cgGalleryViewSortControl'+gid).removeClass('cg_hide');
        $cgHeader.find('.cg_gallery_thumbs_control').removeClass('cg_hide');
        $cgHeader.find('.cg-fullsize-div').removeClass('cg_hide');
    },
    checkHeader: function(gid){

        var isVisibleCGheader = true;
        var $cgHeader = cgJsData[gid].vars.mainCGdiv.find('.cg_header');

        var noCats = false;
        var hadCgHide = false;

        if($cgHeader.hasClass('cg_hide')){
            hadCgHide = true;
            $cgHeader.addClass('cg_height_0_important');
            $cgHeader.removeClass('cg_hide');
        }

        $cgHeader.removeClass('cg_border_bottom_unset_important');
        if(!cgJsData[gid].vars.catArea){
            noCats = true;
            $cgHeader.find('#cgCatSelectAreaContainer'+gid).addClass('cg_hide');
        }
        var noSortDivElements = false;
        if(!$cgHeader.find('.cg_sort_div > *:visible').length){
            noSortDivElements = true;
            $cgHeader.find('#cgGalleryViewSortControl'+gid).addClass('cg_hide');
        }
        var noThumbElements = false;
        if(!$cgHeader.find('.cg_gallery_thumbs_control > *:visible').length){
            noThumbElements = true;
            $cgHeader.find('.cg_gallery_thumbs_control').addClass('cg_hide');
        }
        var noFullSizeDiv = false;
        if(!$cgHeader.find('.cg-fullsize-div > *:visible').length){
            noFullSizeDiv = true;
            $cgHeader.find('.cg-fullsize-div').addClass('cg_hide');
        }

        if(noThumbElements && noFullSizeDiv){
            $cgHeader.addClass('cg_border_bottom_unset_important');
        }

        if(noSortDivElements && noThumbElements && noFullSizeDiv && noCats){
            isVisibleCGheader = false;
            $cgHeader.addClass('cg_hide');
        }

        if(hadCgHide && !isVisibleCGheader){
            $cgHeader.removeClass('cg_height_0_important');
            $cgHeader.addClass('cg_hide');
        } else if(hadCgHide && isVisibleCGheader){
            $cgHeader.removeClass('cg_height_0_important');
        }

        return isVisibleCGheader;

    },
    checkIfGalleryContainerCanBeDisplayed: function(gid,isVisibleCGheader){

        var $mainCGdiv = cgJsData[gid].vars.mainCGdiv;

        if(
            !$mainCGdiv.find('#cgShowTextUntilAnImageAdded'+gid).text().trim().length &&
            (!isVisibleCGheader || $mainCGdiv.find('.cg_header').hasClass('cg_hide')) &&
            cgJsData[gid].vars.imageDataLength<1
        ){
            $mainCGdiv.addClass('cg_hide');
        }
    }
};