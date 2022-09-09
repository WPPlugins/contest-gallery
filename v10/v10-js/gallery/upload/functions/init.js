cgJsClass.gallery.upload.functions.init =  function ($,gid){
    if( typeof cgRecaptchaCallbackUploadFormRendered == 'undefined' || !cgRecaptchaCallbackUploadFormRendered){
        // remove so empty not visible input not there and will be not validated
        $(".cg_recaptcha_not_a_robot_field").remove();
    }
}
cgJsClass.gallery.upload.functions.initForGallery =  function (gid){

    cgJsData[gid].options.pro.AllowUploadIMG = true;
    cgJsData[gid].options.pro.AllowUploadPDF = false;
    cgJsData[gid].options.pro.AllowUploadZIP = false;
    cgJsData[gid].options.pro.AllowUploadTXT = false;
    cgJsData[gid].options.pro.AllowUploadDOC = false;
    cgJsData[gid].options.pro.AllowUploadDOCX = false;
    cgJsData[gid].options.pro.AllowUploadXLS = false;
    cgJsData[gid].options.pro.AllowUploadXLSX = false;
    cgJsData[gid].options.pro.AllowUploadCSV = false;
    cgJsData[gid].options.pro.AllowUploadMP3 = false;
    cgJsData[gid].options.pro.AllowUploadM4A = false;
    cgJsData[gid].options.pro.AllowUploadOGG = false;
    cgJsData[gid].options.pro.AllowUploadWAV = false;
    cgJsData[gid].options.pro.AllowUploadMP4 = false;
    cgJsData[gid].options.pro.AllowUploadMOV = false;
    cgJsData[gid].options.pro.AllowUploadWEBM = false;
    cgJsData[gid].options.pro.AllowUploadPPT = false;
    cgJsData[gid].options.pro.AllowUploadPPTX = false;

    if(cgJsData[gid].forms.upload){
        for(var fieldId in cgJsData[gid].forms.upload){
            if(!cgJsData[gid].forms.upload.hasOwnProperty(fieldId)){
                break;
            }
            var Field_Type = cgJsData[gid].forms.upload[fieldId]['Field_Type'];

            if(Field_Type=='image-f' && cgJsData[gid].forms.upload[fieldId]['Field_Content']){

                var Field_Content = cgJsData[gid].forms.upload[fieldId]['Field_Content'];

                if(typeof Field_Content['file-type-img'] != 'undefined' && Field_Content['file-type-img']!='img'){
                    cgJsData[gid].options.pro.AllowUploadIMG = false;
                }

                if(typeof Field_Content['alternative-file-type-pdf'] != 'undefined' && Field_Content['alternative-file-type-pdf']=='pdf'){
                    cgJsData[gid].options.pro.AllowUploadPDF = true;
                }else if(typeof Field_Content['alternative-file-type-pdf'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadPDF = true;
                }

                if(typeof Field_Content['alternative-file-type-zip'] != 'undefined' && Field_Content['alternative-file-type-zip']=='zip'){
                    cgJsData[gid].options.pro.AllowUploadZIP = true;
                }else if(typeof Field_Content['alternative-file-type-zip'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadZIP = true;
                }

                if(typeof Field_Content['alternative-file-type-txt'] != 'undefined' && Field_Content['alternative-file-type-txt']=='txt'){
                    cgJsData[gid].options.pro.AllowUploadTXT = true;
                }else if(typeof Field_Content['alternative-file-type-txt'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadTXT = true;
                }

                if(typeof Field_Content['alternative-file-type-doc'] != 'undefined' && Field_Content['alternative-file-type-doc']=='doc'){
                    cgJsData[gid].options.pro.AllowUploadDOC = true;
                }else if(typeof Field_Content['alternative-file-type-doc'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadDOC = true;
                }

                if(typeof Field_Content['alternative-file-type-docx'] != 'undefined' && Field_Content['alternative-file-type-docx']=='docx'){
                    cgJsData[gid].options.pro.AllowUploadDOCX = true;
                }else if(typeof Field_Content['alternative-file-type-docx'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadDOCX = true;
                }

                if(typeof Field_Content['alternative-file-type-xls'] != 'undefined' && Field_Content['alternative-file-type-xls']=='xls'){
                    cgJsData[gid].options.pro.AllowUploadXLS = true;
                }else if(typeof Field_Content['alternative-file-type-xls'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadXLS = true;
                }

                if(typeof Field_Content['alternative-file-type-xlsx'] != 'undefined' && Field_Content['alternative-file-type-xlsx']=='xlsx'){
                    cgJsData[gid].options.pro.AllowUploadXLSX = true;
                }else if(typeof Field_Content['alternative-file-type-xlsx'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadXLSX = true;
                }

                if(typeof Field_Content['alternative-file-type-csv'] != 'undefined' && Field_Content['alternative-file-type-csv']=='csv'){
                    cgJsData[gid].options.pro.AllowUploadCSV = true;
                }else if(typeof Field_Content['alternative-file-type-csv'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadCSV = true;
                }

                if(typeof Field_Content['alternative-file-type-mp3'] != 'undefined' && Field_Content['alternative-file-type-mp3']=='mp3'){
                    cgJsData[gid].options.pro.AllowUploadMP3 = true;
                }else if(typeof Field_Content['alternative-file-type-mp3'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadMP3 = true;
                }

                if(typeof Field_Content['alternative-file-type-m4a'] != 'undefined' && Field_Content['alternative-file-type-m4a']=='m4a'){
                    cgJsData[gid].options.pro.AllowUploadM4A = true;
                }else if(typeof Field_Content['alternative-file-type-m4a'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadM4A = true;
                }

                if(typeof Field_Content['alternative-file-type-ogg'] != 'undefined' && Field_Content['alternative-file-type-ogg']=='ogg'){
                    cgJsData[gid].options.pro.AllowUploadOGG = true;
                }else if(typeof Field_Content['alternative-file-type-ogg'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadOGG = true;
                }

                if(typeof Field_Content['alternative-file-type-wav'] != 'undefined' && Field_Content['alternative-file-type-wav']=='wav'){
                    cgJsData[gid].options.pro.AllowUploadWAV = true;
                }else if(typeof Field_Content['alternative-file-type-wav'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadWAV = true;
                }

                if(typeof Field_Content['alternative-file-type-mp4'] != 'undefined' && Field_Content['alternative-file-type-mp4']=='mp4'){
                    cgJsData[gid].options.pro.AllowUploadMP4 = true;
                }else if(typeof Field_Content['alternative-file-type-mp4'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadMP4 = true;
                }

                if(typeof Field_Content['alternative-file-type-mov'] != 'undefined' && Field_Content['alternative-file-type-mov']=='mov'){
                    cgJsData[gid].options.pro.AllowUploadMOV = true;
                }else if(typeof Field_Content['alternative-file-type-mov'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadMOV = true;
                }

                if(typeof Field_Content['alternative-file-type-webm'] != 'undefined' && Field_Content['alternative-file-type-webm']=='webm'){
                    cgJsData[gid].options.pro.AllowUploadWEBM = true;
                }else if(typeof Field_Content['alternative-file-type-webm'] == 'undefined' && cgJsData[gid].options.general.Version>=17){// by default allowed in PRO version
                    cgJsData[gid].options.pro.AllowUploadWEBM = true;
                }

                if(typeof Field_Content['alternative-file-type-ppt'] != 'undefined' && Field_Content['alternative-file-type-ppt']=='ppt'){
                    cgJsData[gid].options.pro.AllowUploadPPT = true;
                }else if(typeof Field_Content['alternative-file-type-ppt'] == 'undefined' && cgJsData[gid].options.general.Version>=17){
                    // since version 17.0.3 no auto set for PRO version of new file types, will be set when creating gallery
                    //cgJsData[gid].options.pro.AllowUploadPPT = true;
                }

                if(typeof Field_Content['alternative-file-type-pptx'] != 'undefined' && Field_Content['alternative-file-type-pptx']=='pptx'){
                    cgJsData[gid].options.pro.AllowUploadPPTX = true;
                }else if(typeof Field_Content['alternative-file-type-pptx'] == 'undefined' && cgJsData[gid].options.general.Version>=17){
                    // since version 17.0.3 no auto set for PRO version of new file types, will be set when creating gallery
                    //cgJsData[gid].options.pro.AllowUploadPPTX = true;
                }

            }

        }
    }

    if(!cgJsClass.gallery.vars.isProVersion){
        cgJsData[gid].options.pro.AllowUploadIMG = true; // in normal version always true for sure
        cgJsData[gid].options.pro.AllowUploadPDF = false;
        cgJsData[gid].options.pro.AllowUploadZIP = false;
        //cgJsData[gid].options.pro.AllowUploadTXT = false;
        //cgJsData[gid].options.pro.AllowUploadDOC = false;
        cgJsData[gid].options.pro.AllowUploadDOCX = false;
        //cgJsData[gid].options.pro.AllowUploadXLS = false;
        cgJsData[gid].options.pro.AllowUploadXLSX = false;
        //cgJsData[gid].options.pro.AllowUploadCSV = false;
        cgJsData[gid].options.pro.AllowUploadMP3 = false;
        cgJsData[gid].options.pro.AllowUploadM4A = false;
        cgJsData[gid].options.pro.AllowUploadOGG = false;
        cgJsData[gid].options.pro.AllowUploadWAV = false;
        cgJsData[gid].options.pro.AllowUploadMP4 = false;
        cgJsData[gid].options.pro.AllowUploadMOV = false;
        cgJsData[gid].options.pro.AllowUploadWEBM = false;
        //cgJsData[gid].options.pro.AllowUploadPPT = false;
        cgJsData[gid].options.pro.AllowUploadPPTX = false;
    }

}