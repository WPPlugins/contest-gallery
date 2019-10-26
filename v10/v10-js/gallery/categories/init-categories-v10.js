cgJsClass.gallery.categories = {
    init:function (gid,data) {// return true oder false für späteren check plus setzt categorien

        if(typeof data == 'object'){

            if(Object.keys(data).length>=1){

                // get categories id
                for(var property in cgJsData[gid].forms.upload){
                    if(cgJsData[gid].forms.upload[property].Field_Type=='selectc-f'){
                        cgJsData[gid].vars.categoriesUploadFormId = property;
                        cgJsData[gid].vars.categoriesUploadFormTitle = cgJsData[gid].forms.upload[property].Field_Content.titel;
                    }
                }

                var active = 0;
                var $cgCatSelectArea = null;
                var $labelContainerOrigin = null;

                for(var i in data){

                    if(data[i]['Active']==1){

                        if($cgCatSelectArea==null){
                            active = 1;
                            $cgCatSelectArea = jQuery('#mainCGdiv'+gid).find('.cg-cat-select-area');
                            $labelContainerOrigin =$cgCatSelectArea.find('label');
                            // vorher leeren bevor er mit labes gefüllt wird

                            $cgCatSelectArea.empty();
                            //cgJsData[gid].options.pro.CatWidget = 1;
                            //cgJsData[gid].options.pro.ShowOther = 1;
                        }


                        var $labelContainer = $labelContainerOrigin;

                        var catId = data[i]['id'].toString();

                        $labelContainer.attr('data-cg-cat-id',catId);
                        $labelContainer.find('input').attr('data-cg-cat-id',catId).val(data[i]['id']).prop('checked',true).attr('data-cg-gid',gid);
                        $labelContainer.find('span').text(data[i]['Name']);
                        // wichtig!!! mit clone ansonsten verweißt die referenz immer auf $labelContainerOrigin !!!!!
                        $labelContainer.clone().appendTo($cgCatSelectArea);

                        cgJsData[gid].vars.categories[catId] = data[i];
                        cgJsData[gid].vars.categories[catId]['Checked'] = true;

                    }

                }

                if(cgJsData[gid].options.pro.CatWidget==1 && active==1){

                    if(cgJsData[gid].options.pro.ShowOther==1){
                        $labelContainerOrigin.attr('data-cg-cat-id',0);
                        $labelContainerOrigin.find('input').attr('data-cg-cat-id',0).val(0);
                        $labelContainerOrigin.find('span').text(cgJsClass.gallery.language.Other);
                        $cgCatSelectArea.append($labelContainerOrigin);
                        // show other category object anlegen
                        cgJsData[gid].vars.categories[0] = {};
                        cgJsData[gid].vars.categories[0]['Checked'] = true;
                        cgJsData[gid].vars.categories[0]['Name'] = cgJsClass.gallery.language.Other;
                    }

                    $cgCatSelectArea.css('display','table');

                    return true;

                }



            }

        }

        return false;

    },
    initClick:function () {

        jQuery(document).on('click','.cg-select-cat',function(){


            // weil der selbe effekt wie bei sorting, bilder müssen appenden
            cgJsClass.gallery.vars.hasToAppend = true;

            cgJsClass.gallery.vars.categoryClicked = true;

            var gid = jQuery(this).attr('data-cg-gid');

            cgJsClass.gallery.getJson.abortGetJson(gid);

            //var catIdClicked = jQuery(this).attr('data-cg-cat-id');
            var checkbox = jQuery(this);
            var categories = [];

            jQuery(this).closest('.cg-cat-select-area').find('.cg-select-cat').each(function(){

                if(jQuery(this).prop('checked')){
                    cgJsData[gid].vars.categories[jQuery(this).attr('data-cg-cat-id')]['Checked'] = true;
                    var catId = jQuery(this).attr('data-cg-cat-id');
                    categories.push(catId);
                }else{
                    cgJsData[gid].vars.categories[jQuery(this).attr('data-cg-cat-id')]['Checked'] = false;
                }

            });


            if(jQuery(this).prop('checked')==true) {
                checkbox.parent().addClass('cg_cat_checkbox_checked');
                checkbox.parent().removeClass('cg_cat_checkbox_unchecked');
            }
            if(jQuery(this).prop('checked')==false){

                checkbox.parent().addClass('cg_cat_checkbox_unchecked');
                checkbox.parent().removeClass('cg_cat_checkbox_checked');

            }

            if(cgJsData[gid].vars.openedRealId>0){
                cgJsClass.gallery.views.close(gid);
            }

            var ids = cgJsClass.gallery.function.search.collectData(gid);

            cgJsClass.gallery.function.search.getFullImageDataFiltered(gid,ids);

            var step = 1; // Weil fängt mit erstem Schritt an
            cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,step,true,false,gid);

            cgJsClass.gallery.vars.categoryClicked = false;

        });

    }
};