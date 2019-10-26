cgJsClass.gallery.views.keypress = {
    init:function () {

            jQuery(document).keydown(function(e) {

                if(jQuery('.cgCenterDiv').is(':visible')){

                    if(e.which == 37 || e.which == 39 || e.which == 27) {

                        var gid = cgJsClass.gallery.vars.openedGallery;

                        var sliderView = false;

                        if((cgJsData[gid].options.pro.SliderFullWindow==1 && cgJsClass.gallery.vars.fullwindow>=1) || cgJsData[gid].options.general.SliderLook==1 ){
                            sliderView = true;
                        }


                        if(gid>0){

                            // left
                            if(e.which == 37) {

                                jQuery(window).off('hashchange');

                                cgJsClass.gallery.vars.keypressStartInSeconds = new Date().getTime()/1000;

                                var order = parseInt(cgJsData[gid].vars.openedGalleryImageOrder)-1;

                                if(order<0){
                                    cgJsClass.gallery.views.singleViewFunctions.clickPrevStep(gid);
                                    return;
                                }

                                // braucht man zur Orientierung zwecks hash change
                                cgJsClass.gallery.vars.showImageClicked = true;
                                cgJsClass.gallery.views.singleViewFunctions.setSliderMargin(order,gid,'left');
                                cgJsClass.gallery.views.singleView.openImage(jQuery,order,false,gid,'left');

                                cgJsClass.gallery.hashchange.activateHashChangeEvent();

                            }

                            // right
                            if(e.which == 39) {

                                jQuery(window).off('hashchange');

                                cgJsClass.gallery.vars.keypressStartInSeconds = new Date().getTime()/1000;

                                var length = cgJsData[gid].image.length;
                                var order = parseInt(cgJsData[gid].vars.openedGalleryImageOrder)+1;

                                if(order>=length){

                                    cgJsClass.gallery.views.singleViewFunctions.clickNextStep(gid);
                                    return;
                                }

                                // braucht man zur Orientierung zwecks hash change
                                cgJsClass.gallery.vars.showImageClicked = true;

                                cgJsClass.gallery.views.singleViewFunctions.setSliderMargin(order,gid,'right');
                                cgJsClass.gallery.views.singleView.openImage(jQuery,order,false,gid,'right');

                                cgJsClass.gallery.hashchange.activateHashChangeEvent();

                            }

                            // escape
                            if(e.which == 27) {

                                if(sliderView!=1){
                                    if(cgJsData[gid].vars.openedRealId>=1){
                                        cgJsClass.gallery.views.close(gid,false,cgJsData[gid].vars.openedRealId);
                                    }
                                }

                                if(sliderView==1){
                                    cgJsClass.gallery.views.fullwindow.closeFunction(gid,true);
                                }

                                if(cgJsClass.gallery.vars.messageContainerShown==true){
                                    jQuery('#cgMessagesContainer').addClass('cg_hide');
                                    cgJsClass.gallery.vars.messageContainerShown=false;
                                }

                                if(cgJsClass.gallery.vars.openedUploadFormGalleryId>=1){
                                    cgJsClass.gallery.upload.close(cgJsClass.gallery.vars.openedUploadFormGalleryId);
                                }

                            }

                        }

                    }



                }else{

                    // escape
                    if(e.which == 27) {

                        if(cgJsClass.gallery.vars.fullwindow>0){

                            var gid = cgJsClass.gallery.vars.fullwindow;
                            cgJsClass.gallery.views.fullwindow.closeFunction(gid);
                            location.href = '#mainCGdivContainer'+gid;

                        }

                        if(cgJsClass.gallery.vars.openedUploadFormGalleryId>=1){
                            cgJsClass.gallery.upload.close(cgJsClass.gallery.vars.openedUploadFormGalleryId);
                        }

                    }


                }

            });


    }
};