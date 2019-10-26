cgJsClass.gallery.dynamicOptions = {
    checkIfStepClick: function (gid) {
        if(location.hash.indexOf('#!gallery'+gid+'/step/')!==-1){

            // Prüfen ob zu her step angegeben wurde der nicht existiert (also zu hoher step). Eigentlich nur bei init-getjson notwendig
            if(typeof gid != 'undefined'){

                var step = parseInt(location.hash.split('/')[1]);
                var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);
                var length = Object.keys(cgJsData[gid].fullImageData).length;
                var stepCheck = Math.ceil(length/PicsPerSite);
                if(step>stepCheck){
                    location.hash = '';
                    location.reload();
                    return;
                }

            }

            return location.hash.split('/')[1];

        }

        return 1;

    },
    checkUrl: function () {

        jQuery.each(cgJsClass.gallery.forms.upload,function (index,value) {

            if(value['Field_Type']=='url-f'){
                cgJsClass.gallery.options.formHasUrlField = 1;
            }

        });

    },
    cg_hide_hide_width: 0,
    check_cg_hide_hide_width: function (index) {

        if(cgJsData[index].vars.options.general.FbLikeGallery==1){cgJsData[index].vars.cg_hide_hide_width=180; cgJsData[index].vars.cgGalleryInfoWidth = 180; }
        else{cgJsData[index].vars.cg_hide_hide_width=130;cgJsData[index].vars.cgGalleryInfoWidth = 130;}

    },
    getInfoAndCategoriesFullImageData: function (gid){

        var countForArray = cgJsData[gid].vars.countAllImages-1;
        var uploadFolderUrl = cgJsData[gid].vars.uploadFolderUrl;

        for(var key in cgJsData[gid].fullImageData){

            // ist schon verarbeitet, Verarbeitung nicht notwendig, continue
/*            if(key<=countForArray){
                continue;
            }*/

            var firstKey = Object.keys(cgJsData[gid].fullImageData[key])[0];
            var realId = cgJsData[gid].fullImageData[key][firstKey]['id'];

            cgJsClass.gallery.dynamicOptions.getJsonInfoData(uploadFolderUrl,gid,realId,key,firstKey);

        }

    },
    getJsonInfoData: function(uploadFolderUrl,gid,realId,key,firstKey){

        if(typeof cgJsData[gid].vars.info[realId] == 'undefined'){

            jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/image-info/image-info-"+realId+".json",{_: new Date().getTime()}).done(function( data ) {

            }).done(function(data) {

                if(data==null){
                    data = [];
                }

                cgJsClass.gallery.info.collectInfo(gid,realId,data);
                cgJsClass.gallery.info.setInfo(realId,gid,false,firstKey,data,true,true);

            });

        }

    },
    getRatingAndCommentsFullImageData: function (gid){

        var countForArray = cgJsData[gid].vars.countAllImages-1;
        var uploadFolderUrl = cgJsData[gid].vars.uploadFolderUrl;

        var length = Object.keys(cgJsData[gid].fullImageData).length;
        var i = 1;
        for(var key in cgJsData[gid].fullImageData){

            // ist schon verarbeitet, Verarbeitung nicht notwendig, continue
/*            if(key<=countForArray){
                continue;
            }*/


            var firstKey = Object.keys(cgJsData[gid].fullImageData[key])[0];
            var realId = cgJsData[gid].fullImageData[key][firstKey]['id'];

            cgJsClass.gallery.dynamicOptions.getJsonImageData(uploadFolderUrl,gid,realId,key,firstKey);

            if(i==length){
                cgJsData[gid].vars.lastRealIdInFullImageDataObject = realId;
            }
            i++;
        }

    },
    getJsonImageData: function(uploadFolderUrl,gid,realId,arrIndex,objectKey){

        jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gid+"/json/image-data/image-data-"+realId+".json",{_: new Date().getTime()}).done(function( data ) {

        }).done(function(data) {

            if(data['rThumb']=='90' || data['rThumb']=='270'){
                var Width = data['Width'];
                var Height = data['Height'];
                data['Width'] = Height;
                data['Height'] = Width;
            }

            var AllowComments = cgJsData[gid].options.general.AllowComments;

            cgJsClass.gallery.dynamicOptions.configureRating(gid,realId,arrIndex,objectKey,data);

            if(data.hasOwnProperty('Exif')){

                cgJsData[gid].vars.rawData[realId]['Exif'] = data.Exif;
            }else{
                cgJsData[gid].vars.rawData[realId]['Exif'] = 0;
            }

            if(AllowComments==1){
                cgJsData[gid].comment[realId] = (isNaN(data.CountC) || typeof data.CountC == 'undefined') ? 0 : parseInt(data.CountC);
                cgJsData[gid].fullImageData[arrIndex][objectKey]['CountC'] = data['CountC'];
            }

            if(cgJsData[gid].vars.lastRealIdInFullImageDataObject==realId){
                cgJsClass.gallery.sorting.showRandomButton(gid);
            }

        });


    },
    getRatingAndComments: function (realId,arrIndex,objectKey,gIndex){
        if(cgJsData[gIndex].options.general.AllowRating>=1 || cgJsData[gIndex].options.general.AllowComments>=1 || cgJsData[gIndex].options.general.FbLike>=1){

            var uploadFolderUrl = cgJsData[gIndex].vars.uploadFolderUrl;
            cgJsData[gIndex].vars.getJson.push(jQuery.getJSON( uploadFolderUrl+"/contest-gallery/gallery-id-"+gIndex+"/json/image-data/image-data-"+realId+".json",{_: new Date().getTime()}).done(function(data) {

                var AllowRating = cgJsData[gIndex].options.general.AllowRating;
                var AllowComments = cgJsData[gIndex].options.general.AllowComments;
                var FbLike = cgJsData[gIndex].options.general.FbLike;

                if(data.hasOwnProperty('Exif')){
                    cgJsData[gIndex].vars.rawData[realId]['Exif'] = data.Exif;
                }else{
                    cgJsData[gIndex].vars.rawData[realId]['Exif'] = 0;
                }

                cgJsClass.gallery.dynamicOptions.configureRating(gIndex,realId,arrIndex,objectKey,data);

                if(AllowRating==1){
                    cgJsClass.gallery.rating.setRatingFiveStar(realId,0,0,true,gIndex);
                }

                if(AllowRating==2){
                    cgJsClass.gallery.rating.setRatingOneStar(realId,0,true,gIndex);
                }

                if(AllowComments==1){
                    cgJsData[gIndex].comment[realId] = (isNaN(data.CountC) || typeof data.CountC == 'undefined') ? 0 : parseInt(data.CountC);
                    cgJsClass.gallery.comment.setComment(realId,0,gIndex);
                }

                if(FbLike==1){
                    cgJsClass.gallery.fbLike.setFbLike(realId,arrIndex, objectKey,gIndex);
                }

                if(cgJsData[gIndex].vars.galleryLoaded == false){
                    var counterCheck = arrIndex+1;
                    if(cgJsData[gIndex].vars.countAllImages == counterCheck){
                        cgJsData[gIndex].vars.galleryLoaded = true;
                    }
                }


            }));
        }

    },
    configureRating:function(gid,realId,arrIndex,objectKey,data){

        var AllowRating = cgJsData[gid].options.general.AllowRating;
        var Manipulate = cgJsData[gid].options.pro.Manipulate;
        var ShowOnlyUsersVotes = cgJsData[gid].options.general.ShowOnlyUsersVotes;
        var CheckLogin = cgJsData[gid].options.general.CheckLogin; // allow only registred uses to vote

        if(AllowRating==1){

            // data countR und data Rating entsprechend anpassen um später leichter sortieren und bewerten zu können.
            // Keine extra conditions später notwendig.
            if(ShowOnlyUsersVotes==1){

                if (typeof cgJsData[gid].cgJsCountRuser[realId] == 'undefined') {
                    cgJsData[gid].cgJsCountRuser[realId] = 0;
                    cgJsData[gid].cgJsRatingUser[realId] = 0;
                    data['CountR'] = cgJsData[gid].cgJsCountRuser[realId];
                    data['Rating'] = cgJsData[gid].cgJsRatingUser[realId];
                }
                else{
                    data['CountR']  = parseInt(cgJsData[gid].cgJsCountRuser[realId]);
                    data['Rating'] = parseInt(cgJsData[gid].cgJsRatingUser[realId]);
                }

            }
            else if(Manipulate==1 && ShowOnlyUsersVotes!=1){

                var addCountR1 = parseInt(data.addCountR1);
                var addCountR2 = parseInt(data.addCountR2);
                var addCountR3 = parseInt(data.addCountR3);
                var addCountR4 = parseInt(data.addCountR4);
                var addCountR5 = parseInt(data.addCountR5);

                data['CountR'] = data['CountR'] + addCountR1 + addCountR2 + addCountR3 + addCountR4 + addCountR5;
                data['Rating'] = data['Rating'] + addCountR1*1+addCountR2*2+addCountR3*3+addCountR4*4+addCountR5*5;

            }

            // ab hier dann data weiter vergeben
            cgJsData[gid].rating[realId] = data;

            // ansonsten kann zu Fehlern kommen wenn Seite direkt geladen wird mit Step 2 und höher
            // wenn das nicht klappt werden diese Bilder die betroffen sind beim Sorting nicht beachtet
            try {
                cgJsData[gid].fullImageData[arrIndex][objectKey]['CountR'] = data['CountR'];
                cgJsData[gid].fullImageData[arrIndex][objectKey]['Rating'] = cgJsData[gid].rating[realId]['Rating'];

                cgJsData[gid].fullImageData[arrIndex][objectKey]['addCountR1'] = data['addCountR1'];
                cgJsData[gid].fullImageData[arrIndex][objectKey]['addCountR2'] = data['addCountR2'];
                cgJsData[gid].fullImageData[arrIndex][objectKey]['addCountR3'] = data['addCountR3'];
                cgJsData[gid].fullImageData[arrIndex][objectKey]['addCountR4'] = data['addCountR4'];
                cgJsData[gid].fullImageData[arrIndex][objectKey]['addCountR5'] = data['addCountR5'];
            }
            catch(err) {
                //console.log(err);
            }


        }

        if(AllowRating==2){

            // data countS entsprechend anpassen um später leichter sortieren und bewerten zu können.
            // Keine extra conditions später notwendig.
            if(ShowOnlyUsersVotes==1){

                if (typeof cgJsData[gid].cgJsCountSuser[realId] == 'undefined') {
                    cgJsData[gid].cgJsCountSuser[realId] = 0;
                    data['CountS'] = cgJsData[gid].cgJsCountSuser[realId];
                }
                else{
                    data['CountS']  = parseInt(cgJsData[gid].cgJsCountSuser[realId]);
                }

            }
            else if(Manipulate==1 && ShowOnlyUsersVotes!=1){

                var addCountS = parseInt(data.addCountS);
                data['CountS'] = data['CountS'] + addCountS;

            }

            // ab hier dann data weiter vergeben
            cgJsData[gid].rating[realId] = data;

            // ansonsten kann zu Fehlern kommen wenn Seite direkt geladen wird mit Step 2 und höher
            // wenn das nicht klappt werden diese Bilder die betroffen sind beim Sorting nicht beachtet
            try {
                cgJsData[gid].fullImageData[arrIndex][objectKey]['CountS'] = data['CountS'];

                cgJsData[gid].fullImageData[arrIndex][objectKey]['addCountS'] = data['addCountS'];

            }
            catch(err) {
                //console.log(err);
            }


        }

    },
    setRatingAndComments: function(realId,arrIndex,objectKey,gIndex){

        var AllowRating = cgJsData[gIndex].options.general.AllowRating;
        var AllowComments = cgJsData[gIndex].options.general.AllowComments;
        var FbLike = cgJsData[gIndex].options.general.FbLike;

        if(AllowRating==1){
            cgJsClass.gallery.rating.setRatingFiveStar(realId,0,0,true,gIndex);
        }

        if(AllowRating==2){
            cgJsClass.gallery.rating.setRatingOneStar(realId,0,true,gIndex);
        }

        if(AllowComments==1){
            cgJsClass.gallery.comment.setComment(realId,0,gIndex);
        }

        if(FbLike==1){
            cgJsClass.gallery.fbLike.setFbLike(realId,arrIndex, objectKey,gIndex);
        }

    },
    setNewCountToMainImageArray: function (realId, countProperty, newCount,gIndex) {

        // add new value to general array. For sorting new values has to be used.
        for(var property  in cgJsData[gIndex].image){

            var firstKey = Object.keys(cgJsData[gIndex].image[property])[0];

            if(cgJsData[gIndex].image[property][firstKey]['id']==realId){

                cgJsData[gIndex].image[property][firstKey][countProperty] = newCount;
                break;
            }

        }

    },
    getCurrentStep: function(gid,realId){

        if(!realId>=1){
            return 1;
        }

        // Array will be returned
        var fullImageDataToUse = cgJsClass.gallery.sorting.returnFullImageDataSorted(gid);

        var i;

        for(var index in fullImageDataToUse){

            // first key is rowid
            var firstKey = Object.keys(fullImageDataToUse[index])[0];
            if(fullImageDataToUse[index][firstKey]['id']==realId){i = index; break;}

        }

        // check steps
        var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);
        var step = Math.floor(i/PicsPerSite)+1;

        return step;

    },
    checkStepsCutImageData: function ($,step,initStepChange,lazy,gid,isOpenPage,calledFromUpload,viewChange){

        if(cgJsData[gid].options.general.SliderLook==23){// not required in the moment 23.06.2019

            cgJsClass.gallery.views.singleViewFunctions.setFurtherSteps(gid,1);
            cgJsClass.gallery.views.initOrderGallery(gid,null,null,null,true,null);

        }else{

              var $mainCGdiv = $('#mainCGdiv'+gid);
            $mainCGdiv.find('.cg_further_images_container').addClass('cg_hide');

          //  if(typeof initStepChange === 'undefined' || initStepChange == false){
               // cgJsData[gid].vars.stepsNavigationTop = $('#mainCGdiv'+gid).find('#cgFurtherImagesContainerDiv'+gid);
        //    }

            if(typeof cgJsData[gid].vars.stepsNavigationTop == 'undefined'){
                cgJsData[gid].vars.stepsNavigationTop = $mainCGdiv.find('#cgFurtherImagesContainerDiv'+gid);
            }

            var stepsNavigationTop = cgJsData[gid].vars.stepsNavigationTop;
            stepsNavigationTop.find('*').not('.cg_further_images_container_position_helper').remove();

            var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);
            var checkStepPicsStart = PicsPerSite*step-PicsPerSite;

            var cuttedData = [];

            var i = 1;

            var start = 1;

            var startStep = step*PicsPerSite;

            var dataCutted = false;

            var lengthData = Object.keys(cgJsData[gid].fullImageDataFiltered).length;

            var lastShortStepInserted = false;

            var fullImageDataToUse = cgJsClass.gallery.sorting.returnFullImageDataSorted(gid);

            for(var property in fullImageDataToUse){

                // generate further steps container always
                if(i % PicsPerSite === 0 && lastShortStepInserted!=true){

                    var stepToInsert = Math.ceil(i/PicsPerSite);

                    if(start==1){
                        var startToInsert = 1;
                    }else{
                        var startToInsert = start+1;
                    }

                    // Extra Exception hier!!!! Damit 2-2 in dem Fall angzeigt wird, statt 1-2
                    if(i==2 && PicsPerSite==1){
                        startToInsert = 2;
                    }

                    var furtherImagesStep = $("<div class='cg_further_images' data-cg-gid='"+gid+"' data-cg-step='"+stepToInsert+"'></div>").text(startToInsert+"-"+i);
                    stepsNavigationTop.append(furtherImagesStep);

                    start = i;

                    // nicht weitermachen einstellen weil letztes schon mal gesetzt wurde,
                    // sonst würde letztes zwei mal gesetzt werden

                    if(i==lengthData){
                        lastShortStepInserted = true;
                    }

                }

                // generate shorter image array now

                // continue if less then step
                if(i<=checkStepPicsStart){i++;continue;}

                if(dataCutted==false){

                    cuttedData[property] = fullImageDataToUse[property];
                }

                if(i==startStep && dataCutted==false){

                   // var count = start/PicsPerSite;

                    stepsNavigationTop.find('.cg_further_images').each(function (index) {

                        var check = index+1;


                        if(check==step){
                            $(this).addClass('cg_further_images_selected');
                        }

                    });

                    dataCutted = true;

                }



                // is last
                if(i>=lengthData && lastShortStepInserted==false){

                    lastShortStepInserted = true;
                    if(i>start){

                        var lastStart = start+1;
                        var stepToInsert = start/PicsPerSite+1;
                        var furtherImagesStep = $("<div class='cg_further_images' data-cg-gid='"+gid+"' data-cg-step='"+stepToInsert+"'></div>").text(lastStart+"-"+i);
                        stepsNavigationTop.append(furtherImagesStep);

                        stepsNavigationTop.find('.cg_further_images').each(function (index) {

                            var check = index+1;


                            if(check==step){
                                $(this).addClass('cg_further_images_selected');
                            }

                        });

                       // break;

                    }

                }

                i++;


            }

            if(lengthData<=PicsPerSite){
                $mainCGdiv.find('.cg_further_images').hide();
            }

            var cuttedDataSorted = [];

            var i = 0;
            for(var index in cuttedData){

                if(initStepChange===true){
                var firstKey = Object.keys(cuttedData[index])[0];
                    delete cuttedData[index][firstKey]['imageObject'];
                }
                cuttedDataSorted[i] = cuttedData[index];
                i++;

            }

            if(cgJsData[gid].options.general.SliderLook==1 && cgJsData[gid].vars.orderGalleries[1]=='SliderLookOrder'){// happens only if isOpenPage first time
                // cgJsData[gid].image will be set here
                cgJsClass.gallery.views.switchView.sortViewSlider(gid,cuttedDataSorted);
            }else{
                cgJsData[gid].image = cuttedDataSorted;
                cgJsData[gid].steps[step] = cuttedDataSorted;
            }

            stepsNavigationTop.css('display','block');

            if(lazy === false){
                $mainCGdiv.find('#mainCGallery'+gid).find('.cg_show').remove();
            }

            var sliderView = false;

            if(cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1){
                sliderView = true;
            }

            if(cgJsData[gid].options.pro.SliderFullWindow==1 && cgJsClass.gallery.vars.fullwindow>=1){
                sliderView = true;
            }

            if(sliderView){
                $mainCGdiv.find('.cg_further_images_container').addClass('cg_hide');
            }else{
                $mainCGdiv.find('.cg_further_images_container').removeClass('cg_hide');
            }

            if(initStepChange===true){
                cgJsClass.gallery.views.initOrderGallery(gid,isOpenPage,calledFromUpload,true,null,viewChange,false,sliderView);
            }

        }

    },
    setCookie: function (gid,cookieName) {
        var d = new Date;
        var expTime = d.getTime() + 20 * 365 * 24 * 60 * 60 *1000; // *1000 wegen microsekunden
        d.setTime(expTime);
        document.cookie = cookieName + "=" + cgJsData[gid].vars.cookieVotingId + ";path=/;expires=" + d.toGMTString();
    },
    getCookie: function (cookieName) {
        var v = document.cookie.match('(^|;) ?' + cookieName + '=([^;]*)(;|$)');
        var toReturn = v ? v[2] : null;
        if(toReturn!=null){
            cgJsClass.gallery.vars.cookiesNotAllowed = false;
        }
        return toReturn;
    }
};
