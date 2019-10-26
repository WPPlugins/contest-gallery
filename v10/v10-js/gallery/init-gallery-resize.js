cgJsClass.gallery.resize = {
    init: function ($) {

        $( window ).resize(function(e){

            jQuery(window).off('hashchange');

            if(cgJsClass.gallery.vars.openedUploadFormGalleryId>0){

                var mainCGdivUploadForm = $('#mainCGdivUploadForm'+cgJsClass.gallery.vars.openedUploadFormGalleryId);
                cgJsClass.gallery.upload.resize(mainCGdivUploadForm);
                cgJsClass.gallery.upload.resizeVertical(mainCGdivUploadForm);

            }

            cgJsClass.gallery.vars.keypressStartInSeconds = new Date().getTime()/1000;

            // prüfen ob sich die Breite überhaupt verändert hat!
          //  if(cgJsClass.gallery.vars.isMobile==true){


                if(cgJsClass.gallery.vars.isMobile==true){
                    var screenWidth = screen.width;
                }else{
                    var screenWidth = $(window).width();
                }

                var screenWidthMore = screenWidth+4;
                var screenWidthLess = screenWidth-4;
                if(cgJsClass.gallery.vars.windowWidthLastResize>screenWidthLess && cgJsClass.gallery.vars.windowWidthLastResize<screenWidthMore){
                   // cgJsClass.gallery.vars.windowWidthLastResize=screenWidth;
                    return;
                }
                cgJsClass.gallery.vars.windowWidthLastResize=screenWidth;


            // fullScreen condition. Im Moment irrelevant.
            if(cgJsClass.gallery.vars.fullscreenStartOpenImage==true){
                return;
            }
            $('.mainCGallery').each(function(index){

                var gid = $(this).attr('data-cg-gid');

                cgJsClass.gallery.views.fullwindow.checkIfGalleryAlreadyFullWindow(gid);

                if(cgJsClass.gallery.vars.messageContainerShown==true){
                    cgJsClass.gallery.function.message.resize();
                }


                //cgJsClass.gallery.views.closeCenterDiv(gid);

                if(cgJsData[gid].vars.currentLook=='height'){
                    cgJsClass.gallery.heightLogic.init($,gid);
                }
                if(cgJsData[gid].vars.currentLook=='thumb'){
                    cgJsClass.gallery.thumbLogic.init($,gid);
                }
                if(cgJsData[gid].vars.currentLook=='row'){
                    cgJsClass.gallery.rowLogic.init($,gid);
                }

                if(cgJsData[gid].vars.openedRealId>=1){
                    setTimeout(function () {
                        jQuery('#cg_show'+cgJsData[gid].vars.openedRealId+' .cg_append').click();
                    },300);
                }

                //    cgJsClass.gallery.resize.resizeInfo(gid);

            });

            cgJsClass.gallery.hashchange.activateHashChangeEvent();

        });

    },
    resizeInfo: function (gid,openPage) {


        var gWidth = jQuery('#mainCGdiv'+gid).width();
        var mainCGallery =  jQuery('#mainCGallery'+gid);


        if(openPage==true){
            setTimeout(function () {
                if(gWidth<=350){

                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');

                    mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');

                    mainCGallery.find('.cg_gallery_info_title div').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');

                }
                else if(gWidth<=500){
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');

                    mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');

                    mainCGallery.find('.cg_gallery_info_title div').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');

                }
                else if(gWidth<=700){

                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');

                    mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');

                    mainCGallery.find('.cg_gallery_info_title div').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');

                }
                else{
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');

                    mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                    mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');

                    mainCGallery.find('.cg_gallery_info_title div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                }
            },500)

        }
        else{

            if(gWidth<=350){

                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');

                mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').addClass('cg_xxs').removeClass('cg_sm').removeClass('cg_xs');

            }
            else if(gWidth<=500){
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');

                mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');

                mainCGallery.find('.cg_gallery_info_title div').addClass('cg_xs').removeClass('cg_sm').removeClass('cg_xxs');
            }
            else if(gWidth<=700){

                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');

                mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');

                mainCGallery.find('.cg_gallery_info_title div').addClass('cg_sm').removeClass('cg_xxs').removeClass('cg_xs');

            }
            else{
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_icon').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_info .cg_gallery_comments_div .cg_gallery_comments_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');

                mainCGallery.find('.cg_gallery_info .cg_gallery_rating_div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_star_one_star').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
                mainCGallery.find('.cg_gallery_rating_div .cg_gallery_rating_div_count').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');

                mainCGallery.find('.cg_gallery_info_title div').removeClass('cg_sm').removeClass('cg_xs').removeClass('cg_xxs');
            }
        }




    },
    setTimeOut: function () {

    },
    resizeCenter: function (cgCenterDiv,gid,mainCGalleryWidth) {

        var AllowComments = cgJsData[gid].options.general.AllowComments;
        if(mainCGalleryWidth<=10000 || AllowComments!=1){

            cgCenterDiv.find('#cgCenterImageDivButtons'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageDiv'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterInfoDiv'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageRatingDiv'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('.cg-center-info-div').removeClass('cg_single_view_full_width');

            return true;

        }
        else{

            cgCenterDiv.find('#cgCenterImageDivButtons'+gid).removeClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageDiv'+gid).removeClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterInfoDiv'+gid).removeClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageRatingDiv'+gid).removeClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageFbLikeDiv'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('.cg-center-info-div').addClass('cg_single_view_full_width');

            return false;

        }

    },
    resizeInfoAndCommentAreas: function (cgCenterDiv,gid,mainCGalleryWidth) {

        var AllowComments = cgJsData[gid].options.general.AllowComments;

        if(mainCGalleryWidth<=680 || AllowComments!=1){

            cgCenterDiv.find('#cgCenterImageInfoDivParent'+gid).addClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageCommentsDivParent'+gid).addClass('cgHundertPercentWidth');

            return true;

        }
        else{

            cgCenterDiv.find('#cgCenterImageInfoDivParent'+gid).removeClass('cgHundertPercentWidth');
            cgCenterDiv.find('#cgCenterImageCommentsDivParent'+gid).removeClass('cgHundertPercentWidth');

            return false;

        }

    },
    offsetThumbCheckToCompare: 0,
    collectedWidth: 0,
    thumbSingleViewResize: function (cgCenterDiv,gid) {

        cgJsClass.gallery.resize.collectedWidth = 0;

        jQuery(cgJsData[gid].image).each(function (index) {

            var firstKey = Object.keys(cgJsData[gid].image[index])[0];
            var offset = cgJsData[gid].image[index][firstKey]['imageObject'].offset().top;
            var offsetThumbCheckToCompare=cgJsClass.gallery.resize.offsetThumbCheckToCompare;
            if(offset>offsetThumbCheckToCompare && offsetThumbCheckToCompare != 0){
                var collectedWidth = cgJsClass.gallery.resize.collectedWidth;
                cgCenterDiv.css('width',collectedWidth+'px');
            }
            else{
                cgJsClass.gallery.resize.collectedWidth = cgJsClass.gallery.resize.collectedWidth + cgJsData[gid].image[index][firstKey]['imageObject'].outerWidth(true);
                cgJsClass.gallery.resize.offsetThumbCheckToCompare = cgJsData[gid].image[index][firstKey]['imageObject'].offset().top;
            }

        });
        return;

        // old code
        /*
                if(cgJsData[index].vars.currentLook=='thumb'){

                    var offsetThumbCheck = 0;
                    var collectedWidth = 0;
                    var i = 0;

                    var cgCenterThumbView = function(collectedWidth,offsetThumbCheck,i){
                        var firstKey = Object.keys(cgJsData[gid].image[i])[0];

                        var offsetThumbCheckToCompare = cgJsData[gid].image[i][firstKey]['imageObject'].offset().top;

                        if(offsetThumbCheckToCompare > offsetThumbCheck && offsetThumbCheck!=0){
                            collectedWidth = collectedWidth+1;
                            cgCenterDiv.css('width',collectedWidth+'px');

                        }
                        else{

                         //   var margin = parseFloat(imageObjects[i][firstKey]['imageObject'].css('margin-left'));
                         //   var border = parseFloat(imageObjects[i][firstKey]['imageObject'].css('border-left')) + parseFloat(imageObjects[i][firstKey]['imageObject'].css('margin-right'));
                      //      var width = imageObjects[i][firstKey]['imageObject'].width();

                         //   var sumWidth = width+margin+border;
        /!*                    console.log('margin')
                            console.log(margin)
                            console.log('border')
                            console.log(border)
                            console.log('width')
                            console.log(width)
                            console.log('sumWidth')
                            console.log(sumWidth)*!/

                            setTimeout(function () {

                                collectedWidth = collectedWidth+cgJsData[gid].image[i][firstKey]['imageObject'].outerWidth(true);
                                cgCenterThumbView(collectedWidth,offsetThumbCheckToCompare,i);
                                i++;

                            },100);


                        }

                    };


                    cgCenterThumbView(collectedWidth,offsetThumbCheck,i);

                }*/


    }
};
