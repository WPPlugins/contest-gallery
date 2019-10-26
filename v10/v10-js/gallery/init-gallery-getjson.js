cgJsClass.gallery.getJson = {
    init: function ($,$mainCGallery,i,length){

        var $gallery = $($mainCGallery[i]);

        var gid = $gallery.attr('data-cg-gid');
        if(typeof cgJsData=='undefined'){
            return;
        }
        if(typeof cgJsData[gid]=='undefined'){
            return;
        }

        cgJsData[gid].vars.mainCGallery = $gallery;
        cgJsData[gid].vars.mainCGdiv = $gallery.closest('#mainCGdiv'+gid);
        cgJsData[gid].vars.mainCGdivHelperParent = $gallery.closest('#mainCGdivHelperParent'+gid);
        cgJsData[gid].vars.cgCenterDivAppearenceHelper = jQuery('#cgCenterDivAppearenceHelper'+gid).removeClass('cg_hide');

        cgJsData[gid].vars.cgCenterDiv = $gallery.find('.cgCenterDiv');

        cgJsData[gid].singleViewOrder = {};
        cgJsData[gid].categories = {};
        cgJsData[gid].image = {};
        cgJsData[gid].imageObject = {};
        cgJsData[gid].images = {};
        cgJsData[gid].forms = {};
        cgJsData[gid].steps = {};
        cgJsData[gid].forms.upload = {};
        cgJsData[gid].rating = {};
        cgJsData[gid].comment = {};
        cgJsData[gid].infoGalleryViewAppended = {};

        var gid = gid;
        var uploadFolderUrl = cgJsData[gid].vars.uploadFolderUrl;

        if(cgJsData[gid].vars.imageDataLength<1){
            $('#mainCGdivContainer'+gid).empty().html('<p><strong>There are no activated images for this gallery (id: '+gid+')</strong></p>');
            i = i+1;
            if(typeof $mainCGallery[i] != 'undefined'){
                cgJsClass.gallery.getJson.init($,$mainCGallery,i,length);
            }
            return;
        }


        if(cgJsData[gid].vars.imageDataLength>10){
            $gallery.closest('#mainCGdivHelperParent'+gid).find('#cgLdsDualRingDivGalleryHide'+gid).removeClass('cg_hide');
        }else{
            $gallery.closest('#mainCGdivHelperParent'+gid).find('#cgLdsDualRingDivGalleryHide'+gid).addClass('cg_hide');
        }


        // check slide options
        if(cgJsData[gid].vars.translateX=='slideDown'){
            cgJsData[gid].vars.translateX=false;
        }else{
            cgJsData[gid].vars.translateX=true;
        }

        $.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-options.json", {_: new Date().getTime()}).done(function( data ) {

        }).done(function(data){

            cgJsData[gid].options = data;

            // NULL options in 0 umwandeln

            for(var property in cgJsData[gid].options.visual){
                if(cgJsData[gid].options.visual[property]===null || cgJsData[gid].options.visual[property].length==0){
                    cgJsData[gid].options.visual[property]=0;
                }
            }

            for(var property in cgJsData[gid].options.general){
                if(cgJsData[gid].options.general[property]===null || cgJsData[gid].options.general[property].length==0){
                    cgJsData[gid].options.general[property]=0;
                }
            }

            for(var property in cgJsData[gid].options.input){
                if(cgJsData[gid].options.input[property]===null || cgJsData[gid].options.input[property].length==0){
                    cgJsData[gid].options.input[property]=0;
                }
            }

            for(var property in cgJsData[gid].options.pro){
                if(cgJsData[gid].options.pro[property]===null || cgJsData[gid].options.pro[property].length==0){
                    cgJsData[gid].options.pro[property]=0;
                }
            }


            if(cgJsData[gid].options.general.CheckCookie==1){


                var cookieName = 'contest-gal1ery-'+gid+'-voting';
                var cookieValue = cgJsClass.gallery.dynamicOptions.getCookie(cookieName);

                if(!cookieValue){
                    cgJsClass.gallery.dynamicOptions.setCookie(gid,cookieName);

                }

                var cookieValue = cgJsClass.gallery.dynamicOptions.getCookie(cookieName);

            }

            $.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-single-view-order.json", {_: new Date().getTime()}).done(function( data ) {
            }).done(function(data){

                cgJsData[gid].singleViewOrder = data;

            $.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-form-upload.json", {_: new Date().getTime()}).done(function( data ) {
            }).done(function(data) {

                cgJsData[gid].forms.upload = data;

                $.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-categories.json", {_: new Date().getTime()}).done(function( data ) {
                }).done(function(data) {

                    // return true oder false für späteren check plus setzt categorien
                    cgJsData[gid].vars.showCategories = cgJsClass.gallery.categories.init(gid,data);

                    cgJsData[gid].vars.categoriesLength = Object.keys(cgJsData[gid].vars.categories).length;

                    $.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-gallery-tstamp.json", {_: new Date().getTime()}).done(function( data ) {
                    }).done(function(tstamp) {
                        cgJsClass.gallery.getJson.lastTstamp = tstamp;

                        try{
                            cgJsClass.gallery.indexeddb.init(uploadFolderUrl,gid,tstamp);

                        }catch(e){

                            cgJsClass.gallery.getJson.getImages(uploadFolderUrl,gid);

                            console.log('indexeddb init did not work')
                            console.log(e);

                        }

                        // for upcomming versions autoreload irgendwann mal
                    //    cgJsClass.gallery.getJson.galleryTstampCheckInit(uploadFolderUrl,gid);

                    });


                });

                i++;

                if(length>i){

                    cgJsClass.gallery.getJson.init($,$mainCGallery,i,length);
                }



            });
            });
        });

    },
    galleryTstampCheckInit: function (uploadFolderUrl,gid){

        this.galleryTstampCheck(uploadFolderUrl,gid);
        this.galleryTstampCheckIntervallSet(uploadFolderUrl,gid);

    },
    galleryTstampCheck: function (uploadFolderUrl,gid){

        jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-gallery-tstamp.json", {_: new Date().getTime()}).done(function( data ) {
        }).done(function(tstamp) {

            if(tstamp != cgJsClass.gallery.getJson.lastTstamp){
                cgJsClass.gallery.getJson.lastTstamp = tstamp;
                cgJsClass.gallery.getJson.getImages(uploadFolderUrl,gid,tstamp);
            }

        });

    },
    galleryTstampCheckIntervallSet: function (uploadFolderUrl,gid){

        cgJsClass.gallery.getJson.galleryTstampCheckIntervall = setInterval(function () {

            cgJsClass.gallery.getJson.galleryTstampCheck(uploadFolderUrl,gid);

        },5000);

    },
    galleryTstampCheckIntervall: null,
    lastTstamp: null,
    getImages: function(uploadFolderUrl,gid,tstamp,isOpenedPage){

        //jQuery('#cgLdsDualRingDivGalleryHide'+gid).removeClass('cg_hide');

        jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/"+gid+"-images.json", {_: new Date().getTime()}).done(function( data ) {

        }).done(function(data){

            cgJsClass.gallery.indexeddb.saveJsonGallery(gid,data,tstamp);
            cgJsClass.gallery.getJson.imageDataPreProcess(gid,data,isOpenedPage);

        });

    },
    imageDataPreProcess: function(gid,data,isOpenedPage){

        for(var index in data){
            // prüfen ob genug properties vorhanden sind zur weiter verarbeitung
            // ansonsten rauslöschen da folge fehler entstehen können
            // eventuell wurde bei speicherung nicht alle files komplett verarbeitet
            if(Object.keys(data[index]).length<15){
                delete data[index];
            }

            // bei einem kaputten index
            if(index==''){
                delete data[index];
            }

        }

        this.imageData(gid,data,null,null,isOpenedPage);

    },
    imageData: function (gid,data,calledFromUpload,processedFilesCounter,isOpenedPage) {

        var $ = cgJsClass.gallery.vars.jQuery;
        var lazy = false;
        var openPage = true;

        var lengthKeys = Object.keys(data).length;
        var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);
        cgJsData[gid].vars.sorting = 'date-desc';
        var $mainCGallery = cgJsData[gid].vars.mainCGallery;
        var $mainCGdiv = cgJsData[gid].vars.mainCGdiv;
        var realId = 0;

        var sliderView = false;

        if(cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1){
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
                    $mainCGdiv.find('.cg_further_images:first-child').click();
                }

            }

            for(var property in cgJsData[gid].imageObject){
                cgJsData[gid].imageObject[property].addClass('cg_hide');
            }

            $('#cg_select_order'+gid).val(1);

        }

        // reset here
        cgJsData[gid].vars.openedRealId = 0;

        if(calledFromUpload!==true){
            if (location.href.indexOf('#!gallery') > -1) {


                var obj = cgJsClass.gallery.hashchange.getRealIdAndGid(isOpenedPage);
                realId = obj['realId'];
                var gidToCompare = obj['gid'];

                if(gidToCompare==gid){
                    cgJsData[gid].vars.openedRealId = realId;
                    if(typeof data[realId] != 'undefined'){
                        cgJsClass.gallery.hashchange.rowIdOfRealId = data[realId]['rowid'];
                    }
                }

            }
        }



        cgJsData[gid].vars.rawData = data;
        cgJsData[gid].vars.imageDataLength = Object.keys(cgJsData[gid].vars.rawData).length;

        cgJsData[gid].fullImageInfoData = {};

        // set row id as main property
        // sorting by rowId as main sorting factor
        // all other data will be saved by realId
        // !!!IMPORTANT, bei RowId sorted first
        // Drei image data typen:
        // vars.rawData, was man am anfang über json ajax call kriegt
        // fullImageData, array sortiert nach rowId als first key
        // image, dynamisches image array data, mit unterschiedlichem first key welcher sich ändert je nach sortierung
        var newData = cgJsClass.gallery.sorting.sortByRowId(gid,true);
        cgJsData[gid].image = newData;

        // For bottom up sorted rawData by numbers
        var dataForSort = cgJsData[gid].vars.rawData;
        var newDataById = {};
        for (var key in dataForSort){
            // add hasOwnPropertyCheck if needed
            var newKey = key;
            newDataById[newKey] = dataForSort[key];
            // add real id to new object value
            newDataById[newKey]['id']  = parseInt(key);

        }
        cgJsData[gid].vars.rawData = newDataById;

        //console.log('rawdata/newdata');

     //   console.log(cgJsData[gid].vars.rawData);
       // console.log(newData);
        var initOrder = false;


        // show loader, loader will be removed in logic (view) functions
        if(PicsPerSite>10){
            $mainCGdiv.find('.cg-lds-dual-ring-div-gallery-hide-mainCGallery').removeClass('cg_hide');
        }
        $mainCGdiv.find('.mainCGallery').addClass('cg_hidden');// WILL BE REMOVED IN LOGIC FUNCTION
        $mainCGdiv.css('display','block').removeClass('cg_hide');


        if(cgJsData[gid].vars.showCategories){
            if(cgJsData[gid].options.general.AllowSort==1){
                jQuery('#cg_select_order'+gid).val("1");
            }

            if(cgJsData[gid].options.general['RandomSort']=='1' && typeof calledFromUpload === 'undefined'){
                cgJsData[gid].vars.sorting='random';
                // Zuerst muss fullImageData gebildet werden um später schuffle darauf anwenden zu können
                cgJsData[gid].image = cgJsClass.gallery.sorting.desc(newData);
                cgJsData[gid].fullImageData = cgJsData[gid].image;
                cgJsData[gid].fullImageDataFiltered = cgJsData[gid].image;
                cgJsData[gid].image = cgJsClass.gallery.sorting.random(gid);
                cgJsData[gid].vars.sortedRandomFullData = cgJsData[gid].image.slice(0);
                cgJsData[gid].fullImageData = cgJsData[gid].image;
            }
            else{
                cgJsData[gid].image = cgJsClass.gallery.sorting.desc(newData);
                cgJsData[gid].vars.sortedDateDescFullData = cgJsData[gid].image.slice(0);
            }


            cgJsData[gid].fullImageData = cgJsData[gid].image;
            var ids = cgJsClass.gallery.function.search.collectData(gid);

            cgJsClass.gallery.function.search.getFullImageDataFiltered(gid,ids);

            if(!calledFromUpload){

                if(realId==0){
                    var step = cgJsClass.gallery.dynamicOptions.checkIfStepClick(gid);
                }else{
                     var step = cgJsClass.gallery.dynamicOptions.getCurrentStep(gid,cgJsData[gid].vars.openedRealId);
                }
            }else{
                var step = 1;
            }

            cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,step,true,lazy,gid,openPage,calledFromUpload);

            //cgJsClass.gallery.views.checkFurtherImagesSteps.init(jQuery,gid);
            initOrder = true;


            cgJsClass.gallery.vars.categoryClicked = false;

        }else{

            if(cgJsData[gid].options.general['RandomSort']=='1' && (typeof calledFromUpload == 'undefined' || calledFromUpload == null)){
                cgJsData[gid].vars.sorting = 'random';
                // Zuerst muss fullImageData gebildet werden um später schuffle darauf anwenden zu können
                cgJsData[gid].image = cgJsClass.gallery.sorting.desc(newData);
                cgJsData[gid].fullImageData = cgJsData[gid].image;
                cgJsData[gid].fullImageDataFiltered = cgJsData[gid].image;
                cgJsData[gid].image = cgJsClass.gallery.sorting.random(gid);
                cgJsData[gid].vars.sortedRandomFullData = cgJsData[gid].image.slice(0);
                cgJsData[gid].fullImageData = cgJsData[gid].image;
            }
            else if(cgJsData[gid].vars.sorting=='date-desc'){
                cgJsData[gid].image = cgJsClass.gallery.sorting.desc(newData);
                cgJsData[gid].vars.sortedDateDescFullData = cgJsData[gid].image.slice(0);

                cgJsData[gid].fullImageData = cgJsData[gid].image;
            }
            else if(cgJsData[gid].vars.sorting=='date-asc'){
                cgJsData[gid].image = cgJsClass.gallery.sorting.asc(newData);
                cgJsData[gid].fullImageData = cgJsData[gid].image;
                cgJsData[gid].vars.sortedDateAscFullData = cgJsData[gid].image.slice(0);
            }
            cgJsData[gid].fullImageDataFiltered = cgJsData[gid].fullImageData;

            // Cut data here or something like this if data length higher then PicsPerSite
            if(lengthKeys > PicsPerSite){
                if(realId==0){
                    var step = cgJsClass.gallery.dynamicOptions.checkIfStepClick(gid);
                }else{
                    var step = cgJsClass.gallery.dynamicOptions.getCurrentStep(gid,cgJsData[gid].vars.openedRealId);
                }

                cgJsClass.gallery.dynamicOptions.checkStepsCutImageData($,step,false,lazy,gid,openPage,calledFromUpload,false);

                //cgJsClass.gallery.views.checkFurtherImagesSteps.init(jQuery,gid);
            }

        }

        cgJsData[gid].vars.countAllImages = Object.keys(cgJsData[gid].image).length;

        if(!initOrder){
            cgJsClass.gallery.views.initOrderGallery(gid,openPage,calledFromUpload);
        }

        cgJsClass.gallery.hover.init(jQuery);

        // Get rating and data for the rest of fullImaeData, needed later because of sorting
        if(lengthKeys > PicsPerSite){
            cgJsClass.gallery.dynamicOptions.getRatingAndCommentsFullImageData(gid);
            cgJsClass.gallery.dynamicOptions.getInfoAndCategoriesFullImageData(gid);
        }else{
            cgJsClass.gallery.sorting.showRandomButtonInstantly(gid);
        }

        cgJsClass.gallery.views.fullwindow.checkIfGalleryAlreadyFullWindow(gid);

        $('#cgLdsDualRingDivGalleryHide'+gid).addClass('cg_hide');


        // prüfen ob die unteren steps auch agezeigt werden sollen
        setTimeout(function () {
            cgJsClass.gallery.views.cloneFurtherImagesStep(gid,true);
        },500);


    },
    removeMainCGalleryLoader: function($mainCGdiv){

        // cg_fade_in
        setTimeout(function () {
            $mainCGdiv.find('.cg-lds-dual-ring-div-gallery-hide-mainCGallery').addClass('cg_hide');
            $mainCGdiv.find('.mainCGallery').removeClass('cg_hide').addClass('cg_fade_in');
        },700);

    },
    abortGetJson: function (gid) {

        for(var key in cgJsData[gid].vars.getJson){
            cgJsData[gid].vars.getJson[key].abort();
        }
        cgJsData[gid].vars.getJson = [];

    }
};
