<?php
if(!defined('ABSPATH')){exit;}

global $wpdb;

$galeryNR = $_GET['option_id'];
$GalleryID = $_GET['option_id'];

$upload_dir = wp_upload_dir();
$uploadFolder = wp_upload_dir();

$isEditOptions = true;

$replyMailNote = '<b>(Note for testing: mail is send to and "Reply mail" can not be the same)</b>';

$tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";
$tablename_options_input = $wpdb->prefix . "contest_gal1ery_options_input";
$tablename_options_visual = $wpdb->prefix . "contest_gal1ery_options_visual";
$tablename_form_input = $wpdb->prefix . "contest_gal1ery_f_input";
$tablename_email_admin = $wpdb->prefix . "contest_gal1ery_mail_admin";
$tablenameemail = $wpdb->prefix . "contest_gal1ery_mail";
$tablename_pro_options = $wpdb->prefix . "contest_gal1ery_pro_options";
//$tablename_mail_gallery = $wpdb->prefix . "contest_gal1ery_mail_gallery";
$tablename_mail_confirmation = $wpdb->prefix . "contest_gal1ery_mail_confirmation";

/*$tinymceStyle = '<style type="text/css">
				   .switch-tmce {display:inline;}
				   .wp-editor-area{height:120px;}
				   .wp-editor-tabs{float:left;}
				   body#tinymce{width:unset !important;}
				   </style>';

// TINY MCE Settings here
$settingsHTMLarea = array(
    "media_buttons"=>false,
    'editor_class' => 'cg-small-textarea',
    'default_post_edit_rows'=> 10,
    "teeny" => true,
    "dfw" => true,
    'editor_css' => $tinymceStyle
);*/

//$optionID = @@$_POST['option_id'];
$galeryID = $GalleryID;
include(__DIR__ ."/../../../check-language.php");


$selectSQL1 = $wpdb->get_results( "SELECT * FROM $tablenameOptions WHERE id = '$galeryNR'" );
$selectSQL2 = $wpdb->get_results( "SELECT * FROM $tablename_options_input WHERE GalleryID = '$galeryNR'" );
$selectSQL3 = $wpdb->get_results( "SELECT * FROM $tablename_options_visual WHERE GalleryID = '$galeryNR'" );


$selectSQL4 = $wpdb->get_results( "SELECT * FROM $tablename_pro_options WHERE GalleryID = '$galeryNR'" );

/*var_dump($galeryNR);
var_dump("SELECT * FROM $tablename_pro_options WHERE GalleryID = '$galeryNR'");
var_dump($tablenameOptions);
var_dump($tablename_pro_options);

echo "<pre>";
print_r($selectSQL4);
echo "</pre>";*/

foreach($selectSQL4 as $value4){

    $ForwardAfterRegUrl = html_entity_decode(stripslashes($value4->ForwardAfterRegUrl));
    $ForwardAfterRegText = contest_gal1ery_convert_for_html_output_without_nl2br($value4->ForwardAfterRegText);
    $ForwardAfterLoginUrlCheck = ($value4->ForwardAfterLoginUrlCheck==1) ? 'checked' : '';
    $ForwardAfterLoginUrlStyle = ($value4->ForwardAfterLoginUrlCheck==1) ? 'style="height:100px;"' : 'disabled style="background-color:#e0e0e0;height:100px;"';
    $ForwardAfterLoginUrl = contest_gal1ery_no_convert($value4->ForwardAfterLoginUrl);
    $ForwardAfterLoginTextCheck = ($value4->ForwardAfterLoginTextCheck==1) ? 'checked' : '';
    $ForwardAfterLoginTextStyle = ($value4->ForwardAfterLoginTextCheck==1) ? 'style="height:100px;"' : 'disabled style="background-color:#e0e0e0;height:100px;"';
    $ForwardAfterLoginText = contest_gal1ery_convert_for_html_output_without_nl2br($value4->ForwardAfterLoginText);
    $TextEmailConfirmation = contest_gal1ery_convert_for_html_output_without_nl2br($value4->TextEmailConfirmation);
    $TextAfterEmailConfirmation = contest_gal1ery_convert_for_html_output_without_nl2br($value4->TextAfterEmailConfirmation);
    $RegMailAddressor = contest_gal1ery_convert_for_html_output_without_nl2br($value4->RegMailAddressor);
    $RegMailReply = contest_gal1ery_convert_for_html_output_without_nl2br($value4->RegMailReply);
    $RegMailSubject = contest_gal1ery_convert_for_html_output_without_nl2br($value4->RegMailSubject);
    $UploadRequiresCookieMessage = contest_gal1ery_convert_for_html_output_without_nl2br($value4->UploadRequiresCookieMessage);
    $RegUserUploadOnlyText = contest_gal1ery_convert_for_html_output_without_nl2br($value4->RegUserUploadOnlyText);

    $RegUserGalleryOnly = ($value4->RegUserGalleryOnly==1) ? 'checked' : '';

    $CheckLoginUpload = ($value4->RegUserUploadOnly==1) ? 'checked' : '';
    $CheckCookieUpload = ($value4->RegUserUploadOnly==2) ? 'checked' : '';
    $CheckIpUpload = ($value4->RegUserUploadOnly==3) ? 'checked' : '';

    $RegUserGalleryOnlyText = contest_gal1ery_convert_for_html_output_without_nl2br($value4->RegUserGalleryOnlyText);
    $RegUserMaxUpload = (empty($value4->RegUserMaxUpload)) ? '' : $value4->RegUserMaxUpload;
    $PreselectSort = (empty($value4->PreselectSort)) ? 'date_descend' : $value4->PreselectSort;

    $FbLikeNoShare = ($value4->FbLikeNoShare==1) ? 'checked' : '';
    $FbLikeOnlyShare = ($value4->FbLikeOnlyShare==1) ? 'checked' : '';

    $DeleteFromStorageIfDeletedInFrontend = ($value4->DeleteFromStorageIfDeletedInFrontend==1) ? 'checked' : '';

    $Manipulate = ($value4->Manipulate==1) ? 'checked' : '';
    $MinusVote = ($value4->MinusVote==1) ? 'checked' : '';
    $SliderFullWindow = ($value4->SliderFullWindow==1) ? 'checked' : '';
    $VoteNotOwnImage = ($value4->VoteNotOwnImage==1) ? 'checked' : '';
    $RegMailOptional = ($value4->RegMailOptional==1) ? 'checked' : '';

    $CustomImageName = ($value4->CustomImageName==1) ? 'checked' : '';
    $CustomImageNamePath = contest_gal1ery_convert_for_html_output_without_nl2br($value4->CustomImageNamePath);

    if(empty($value4->SlideTransition)){
        $value4->SlideTransition = 'translateX';
    }

    $checkIpCheckUpload = '';

    if(empty($RegUserMaxUpload) && empty($value4->RegUserUploadOnly)){// do this for upgrade version 10.9.8.4.3
        $checkIpCheckUpload = 'checked';
    }

    $SlideHorizontal = ($value4->SlideTransition=='translateX') ? 'checked' : '';
    $SlideVertical = ($value4->SlideTransition=='slideDown') ? 'checked' : '';
    $Search = ($value4->Search==1) ? 'checked' : '';
    $GalleryUpload = ($value4->GalleryUpload==1) ? 'checked' : '';
    $VotePerCategory = ($value4->VotePerCategory==1) ? 'checked' : '';
    $VotesPerCategory = $value4->VotesPerCategory;
    if($VotesPerCategory==0){$VotesPerCategory='';}

    $GalleryUploadOnlyUser = ($value4->GalleryUploadOnlyUser==1) ? 'checked' : '';
    $ShowNickname = ($value4->ShowNickname==1) ? 'checked' : '';
    $ShowExif = ($value4->ShowExif==1) ? 'checked' : '';
    $GalleryUploadConfirmationText = contest_gal1ery_convert_for_html_output_without_nl2br($value4->GalleryUploadConfirmationText);
    $GalleryUploadTextAfter = contest_gal1ery_convert_for_html_output_without_nl2br($value4->GalleryUploadTextAfter);
    $GalleryUploadTextBefore = contest_gal1ery_convert_for_html_output_without_nl2br($value4->GalleryUploadTextBefore);

    $VotesInTime = ($value4->VotesInTime==1) ? 'checked' : '';
    $VotesInTimeQuantity = html_entity_decode(stripslashes($value4->VotesInTimeQuantity));
    $VotesInTimeIntervalReadable = html_entity_decode(stripslashes($value4->VotesInTimeIntervalReadable));
    $VotesInTimeIntervalReadableExploded = explode(':',$VotesInTimeIntervalReadable);
    $cg_date_hours_vote_interval = $VotesInTimeIntervalReadableExploded[0];


    /*        if($cg_date_hours_vote_interval<10){
                $cg_date_hours_vote_interval = '0'.$cg_date_hours_vote_interval;
            }*/

    if(!empty($VotesInTimeIntervalReadableExploded[1])){
        $cg_date_mins_vote_interval = $VotesInTimeIntervalReadableExploded[1];
    }else{
        $cg_date_mins_vote_interval = '00';
    }

    /*        if($cg_date_mins_vote_interval<10){
                $cg_date_mins_vote_interval = '0'.$cg_date_mins_vote_interval;
            }*/

    $VotesInTimeIntervalSeconds = html_entity_decode(stripslashes($value4->VotesInTimeIntervalSeconds));
    $VotesInTimeIntervalAlertMessage = contest_gal1ery_no_convert($value4->VotesInTimeIntervalAlertMessage);

    $HideRegFormAfterLogin = ($value4->HideRegFormAfterLogin==1) ? 'checked' : '';
    $HideRegFormAfterLoginShowTextInstead = ($value4->HideRegFormAfterLoginShowTextInstead==1) ? 'checked' : '';
    $HideRegFormAfterLoginTextToShow = contest_gal1ery_convert_for_html_output_without_nl2br($value4->HideRegFormAfterLoginTextToShow);

    /*
            $VotesInTime = (!empty($_POST['VotesInTime'])) ? '1' : '0';
            $VotesInTimeQuantity = (!empty($_POST['VotesInTimeQuantity'])) ? @$_POST['VotesInTimeQuantity'] : $VotesInTimeQuantity;
            if(!empty($_POST['cg_date_hours_vote_interval']) && !empty($_POST['cg_date_mins_vote_interval'])){
                $_POST['VotesInTimeIntervalReadable'] = $_POST['cg_date_hours_vote_interval'].":".$_POST['cg_date_mins_vote_interval'];
                $_POST['VotesInTimeIntervalSeconds'] = intval($_POST['cg_date_hours_vote_interval'])*(intval($_POST['cg_date_mins_vote_interval'])*60);
            }
            $VotesInTimeIntervalReadable = (!empty($_POST['VotesInTimeIntervalReadable'])) ? @$_POST['VotesInTimeIntervalReadable'] : $VotesInTimeIntervalReadable;
            $VotesInTimeIntervalSeconds = (!empty($_POST['VotesInTimeIntervalSeconds'])) ? @$_POST['VotesInTimeIntervalSeconds'] : $VotesInTimeIntervalSeconds;
            $VotesInTimeIntervalAlertMessage = (!empty($_POST['VotesInTimeIntervalAlertMessage'])) ? @$_POST['VotesInTimeIntervalAlertMessage'] : $VotesInTimeIntervalAlertMessage;*/

}


$checkDataFormOutput = $wpdb->get_results("SELECT * FROM $tablename_form_input WHERE GalleryID = $galeryNR and (Field_Type = 'comment-f' or Field_Type = 'text-f' or Field_Type = 'email-f')");

$selectSQLemailAdmin = $wpdb->get_row( "SELECT * FROM $tablename_email_admin WHERE GalleryID = '$galeryNR'" );
$ContentAdminMail = $selectSQLemailAdmin->Content;
$ContentAdminMail = contest_gal1ery_convert_for_html_output_without_nl2br($ContentAdminMail);


// Reihenfolge der Gallerien wird ermittelt --- ENDE


foreach($selectSQL1 as $value){

    $selectedCheckComments = ($value->AllowComments==1) ? 'checked' : '';
    $selectedCheckRating = ($value->AllowRating==1) ? 'checked' : '';
    $selectedCheckRating2 = ($value->AllowRating==2) ? 'checked' : '';
    $selectedCheckFbLike = ($value->FbLike==1) ? 'checked' : '';
    $selectedCheckFbLikeGallery = ($value->FbLikeGallery==1) ? 'checked' : '';
    $selectedCheckFbLikeGalleryVote = ($value->FbLikeGalleryVote==1) ? 'checked' : '';
    $selectedRatingOutGallery = ($value->RatingOutGallery==1) ? 'checked' : '';
    $selectedCommentsOutGallery = ($value->CommentsOutGallery==1) ? 'checked' : '';
    $selectedCheckIp = ($value->IpBlock==1) ? 'checked' : '';
    $selectedCheckFb = ($value->FbLike==1) ? 'checked' : '';
    $CheckLogin = ($value->CheckLogin==1) ? 'checked' : '';
    $CheckIp = ($value->CheckIp==1) ? 'checked' : '';
    $CheckCookie = ($value->CheckCookie==1) ? 'checked' : '';
    $RegistryUserRole = html_entity_decode(stripslashes($value->RegistryUserRole));

    if($CheckLogin == '' && $CheckIp == '' && $CheckCookie == ''){
        $CheckLogin = 'checked';
    }

    $CheckCookieAlertMessage = contest_gal1ery_no_convert($value->CheckCookieAlertMessage);


    if(empty($CheckCookieAlertMessage)){
        $CheckCookieAlertMessage = 'Please allow cookies to vote';
    }

    $HideUntilVote = ($value->HideUntilVote==1) ? 'checked' : '';
    $ShowOnlyUsersVotes = ($value->ShowOnlyUsersVotes==1) ? 'checked' : '';
    $HideInfo = ($value->HideInfo==1) ? 'checked' : '';

    //echo "<br>HideInfo: $HideInfo<br>";

    $ActivateUpload = ($value->ActivateUpload==1) ? 'checked' : '';
    $ContestEnd = ($value->ContestEnd==1) ? 'checked' : '';
    $ContestEndInstant = ($value->ContestEnd==2) ? 'checked' : '';
    $ContestEndTime = date('Y-m-d',(!empty($value->ContestEndTime)) ? $value->ContestEndTime : 0);
    $ContestStart = ($value->ContestStart==1) ? 'checked' : '';
    $ContestStartTime = date('Y-m-d',(!empty($value->ContestStartTime)) ? $value->ContestStartTime : 0);

    $ContestEndTimeHours = '';
    $ContestEndTimeMins = '';
    if(!empty($ContestEndTime)){
        $ContestEndTimeHours = date('H',($value->ContestEndTime==='') ? 0 : $value->ContestEndTime);
        $ContestEndTimeMins = date('i',($value->ContestEndTime==='') ? 0 : $value->ContestEndTime);
    }

    $ContestStartTimeHours = '';
    $ContestStartTimeMins = '';
    if(!empty($ContestStartTime)){
        $ContestStartTimeHours = date('H',($value->ContestStartTime==='') ? 0 : $value->ContestStartTime);
        $ContestStartTimeMins = date('i',($value->ContestStartTime==='') ? 0 : $value->ContestStartTime);
    }

    echo "<input type='hidden' id='getContestEndTime' value='".@$ContestEndTime."'>";
    echo "<input type='hidden' id='getContestStartTime' value='".@$ContestStartTime."'>";
    $FullSize = ($value->FullSize==1) ? 'checked' : '';// full screen mode!
    $FullSizeGallery = ($value->FullSizeGallery==1) ? 'checked' : '';// full window mode!
    $FullSizeSlideOutStart = ($value->FullSizeSlideOutStart==1) ? 'checked' : '';
    $OnlyGalleryView = ($value->OnlyGalleryView==1) ? 'checked' : '';
    $SinglePicView = ($value->SinglePicView==1) ? 'checked' : '';
    $ScaleOnly = ($value->ScaleOnly==1) ? 'checked' : '';
    $ScaleAndCut = ($value->ScaleAndCut==1) ? 'checked' : '';

    $AllowGalleryScript = ($value->AllowGalleryScript==1) ? 'checked' : '';

    $InfiniteScroll = $value->InfiniteScroll;

    //echo "<br>InfiniteScroll: $InfiniteScroll<br>";


    //$InfiniteScroll = ($value->InfiniteScroll==1) ? 'checked' : '';


    $FullSizeImageOutGallery = ($value->FullSizeImageOutGallery==1) ? 'checked' : '';
    $FullSizeImageOutGalleryNewTab = ($value->FullSizeImageOutGalleryNewTab==1) ? 'checked' : '';
    $ShowAlwaysInfoSlider = ($value->ShowAlwaysInfoSlider==1) ? 'checked' : '';
    $HeightLook = ($value->HeightLook==1) ? 'checked' : '';
    $RowLook = ($value->RowLook==1) ? 'checked' : '';
    $ThumbsInRow = ($value->ThumbsInRow==1) ? 'checked' : '';
    $LastRow = ($value->LastRow==1) ? 'checked' : '';
    $AllowSort = ($value->AllowSort==1) ? 'checked' : '';
    $RandomSort = ($value->RandomSort==1) ? 'checked' : '';
    $RandomSortButton = ($value->RandomSortButton==1) ? 'checked' : '';
    $PicsInRow = $value->PicsInRow;
    $PicsPerSite = $value->PicsPerSite;
    $VotesPerUser = $value->VotesPerUser;
    if($VotesPerUser==0){$VotesPerUser='';}
    $GalleryName1 = $value->GalleryName;
    $ShowAlways = $value->ShowAlways;
    @$selectedShowAlways = ($value->ShowAlways==1) ? 'checked' : '';

    //echo "<br>GalleryName: $GalleryName<br>";

    // Forward images to URL options

    @$Use_as_URL = $wpdb->get_var( "SELECT Use_as_URL FROM $tablename_form_input WHERE GalleryID = '$galeryNR' AND Use_as_URL = '1' ");
    //echo "<br>Use_as_URL: $Use_as_URL<br>";
    @$ForwardToURL = ($value->ForwardToURL==1) ? 'checked' : '';
    @$ForwardType = ($value->ForwardType==2) ? 'checked' : '';
    //echo $ForwardType;
    //Prüfen ob Forward URL aus dem Slider oder aus der Gallerie weiterleiten soll
    @$ForwardFrom = $value->ForwardFrom;
    @$ForwardFromSlider = ($ForwardFrom==1) ? 'checked' : '';
    @$ForwardFromGallery = ($ForwardFrom==2) ? 'checked' : '';
    @$ForwardFromSinglePic = ($ForwardFrom==3) ? 'checked' : '';

    // Forward images to URL options --- ENDE

    $ThumbLook = ($value->ThumbLook==1) ? 'checked' : '';
    $SliderLook = ($value->SliderLook==1) ? 'checked' : '';
    $AdjustThumbLook = ($value->AdjustThumbLook==1) ? 'checked' : '';

    $WidthThumb = $value->WidthThumb;
    $HeightThumb = $value->HeightThumb;
    $DistancePics = $value->DistancePics;
    $DistancePicsV = $value->DistancePicsV;

    $WidthGallery = $value->WidthGallery;
    $HeightGallery = $value->HeightGallery;
    $HeightLookHeight = $value->HeightLookHeight;
    $Inform = $value->Inform;
    $InformAdmin = ($value->InformAdmin==1) ? 'checked' : '';
    $MaxResJPGwidth = $value ->MaxResJPGwidth;
    $MaxResJPGheight = $value ->MaxResJPGheight;
    //Leeren Wert kann man by MySQL nicht einfügen. Es entsteht immer eine NULL
    if($MaxResJPGwidth==0){$MaxResJPGwidth='';}
    if($MaxResJPGheight==0){$MaxResJPGheight='';}
    $MaxResPNGwidth = $value ->MaxResPNGwidth;
    $MaxResPNGheight = $value ->MaxResPNGheight;
    if($MaxResPNGwidth==0){$MaxResPNGwidth='';}
    if($MaxResPNGheight==0){$MaxResPNGheight='';}
    $MaxResGIFwidth = $value ->MaxResGIFwidth;
    $MaxResGIFheight = $value ->MaxResGIFheight;
    if($MaxResGIFwidth==0){$MaxResGIFwidth='';}
    if($MaxResGIFheight==0){$MaxResGIFheight='';}
    $MaxResJPGon = ($value->MaxResJPGon==1) ? 'checked' : '';
    $MaxResPNGon = ($value->MaxResPNGon==1) ? 'checked' : '';
    $MaxResGIFon = ($value->MaxResGIFon==1) ? 'checked' : '';
    $FbLikeGoToGalleryLink = (empty($value->FbLikeGoToGalleryLink)) ? '' : $value->FbLikeGoToGalleryLink;
    $FbLikeGoToGalleryLink = contest_gal1ery_no_convert($FbLikeGoToGalleryLink);

    $ActivatePostMaxMB = ($value->ActivatePostMaxMB==1) ? 'checked' : '';
    $PostMaxMB = $value ->PostMaxMB;
    if($PostMaxMB==0){$PostMaxMB='';}

    $ActivateBulkUpload = ($value->ActivateBulkUpload==1) ? 'checked' : '';
    $BulkUploadQuantity = $value ->BulkUploadQuantity;
    if($BulkUploadQuantity==0){$BulkUploadQuantity='';}

    $BulkUploadMinQuantity = $value->BulkUploadMinQuantity;
    if($BulkUploadMinQuantity==0){$BulkUploadMinQuantity='';}

    $GalleryName = $value->GalleryName;

}


//print_r($selectSQL2);

foreach($selectSQL2 as $value2){

    // Wenn 0 dann confirmation text, wenn 1 dann URL Weiterleitung
    $Forward = ($value2->Forward==1) ? 'checked' : '';
    $ForwardUploadConf = ($value2->Forward==0) ? 'checked' : '';
    $ForwardUploadURL = ($value2->Forward==1) ? 'checked' : '';
    $ShowFormAfterUpload = ($value2->ShowFormAfterUpload==1) ? 'checked' : '';
    //echo "$Forward";
    $forward_url_disabled = ($value2->Forward==1) ? 'style="width:500px;"' : 'disabled style="background: #e0e0e0;width:500px;"';
    $Forward_URL = $value2->Forward_URL;
    $Forward_URL = contest_gal1ery_no_convert($Forward_URL);
    $Confirmation_Text = $value2->Confirmation_Text;
    $Confirmation_Text = contest_gal1ery_convert_for_html_output_without_nl2br($Confirmation_Text);
    $Confirmation_Text_Disabled = ($value2->Forward==0) ? '' : 'disabled';

}

//	print_r($selectSQL3);

foreach($selectSQL3 as $value3){

    $Field1IdGalleryView = $value3->Field1IdGalleryView;
    $ThumbViewBorderWidth = $value3->ThumbViewBorderWidth;
    $ThumbViewBorderRadius = $value3->ThumbViewBorderRadius;
    $ThumbViewBorderColor = $value3->ThumbViewBorderColor;
    $ThumbViewBorderColorPlaceholder = (empty($ThumbViewBorderColor)) ? "placeholder='000000'" : '';
    $ThumbViewBorderOpacity = $value3->ThumbViewBorderOpacity;
    $HeightViewBorderWidth = $value3->HeightViewBorderWidth;
    $HeightViewBorderRadius = $value3->HeightViewBorderRadius;
    $HeightViewBorderColor = $value3->HeightViewBorderColor;
    $HeightViewBorderColorPlaceholder = (empty($HeightViewBorderColor)) ? "placeholder='000000'" : '';
    $HeightViewBorderOpacity = $value3->HeightViewBorderOpacity;
    $HeightViewSpaceWidth = $value3->HeightViewSpaceWidth;
    $HeightViewSpaceHeight = $value3->HeightViewSpaceHeight;
    $RowViewBorderWidth = $value3->RowViewBorderWidth;
    $RowViewBorderRadius = $value3->RowViewBorderRadius;
    $RowViewBorderColor = $value3->RowViewBorderColor;
    $RowViewBorderColorPlaceholder = (empty($RowViewBorderColor)) ? "placeholder='000000'" : '';
    $RowViewBorderOpacity = $value3->RowViewBorderOpacity;
    $RowViewSpaceWidth = $value3->RowViewSpaceWidth;
    $RowViewSpaceHeight = $value3->RowViewSpaceHeight;
    $TitlePositionGallery = $value3->TitlePositionGallery;
    $RatingPositionGallery = $value3->RatingPositionGallery;
    $CommentPositionGallery = $value3->CommentPositionGallery;
    $ActivateGalleryBackgroundColor = ($value3->ActivateGalleryBackgroundColor==1) ? 'checked' : '' ;
    $GalleryBackgroundColor = $value3->GalleryBackgroundColor;
    $GalleryBackgroundColorPlaceholder = (empty($GalleryBackgroundColor)) ? "placeholder='000000'" : '';
    $GalleryBackgroundOpacity = $value3->GalleryBackgroundOpacity;
    $OriginalSourceLinkInSlider = ($value3->OriginalSourceLinkInSlider==1) ? 'checked' : '';
    $PreviewInSlider = ($value3->PreviewInSlider==1) ? 'checked' : '';
    $FeControlsStyleWhite = ($value3->FeControlsStyle=='white' OR empty($value3->FeControlsStyle)) ? 'checked' : '';
    $FeControlsStyleBlack = ($value3->FeControlsStyle=='black') ? 'checked' : '';
    $GalleryStyleCenterWhiteChecked = ($value3->GalleryStyle=='center-white') ? 'checked' : '';
    $GalleryStyleCenterBlackChecked = ($value3->GalleryStyle=='center-black' OR empty($value3->GalleryStyle)) ? 'checked' : '';
    $AllowSortOptions = (!empty($value3->AllowSortOptions)) ? $value3->AllowSortOptions : 'date-desc,date-asc,rate-desc,rate-asc,rate-average-desc,rate-average-asc,comment-desc,comment-asc,random';
    $BlogLook = (!empty($value3->BlogLook)) ? 'checked' : '';
    $BlogLookOrder = (!empty($value3->BlogLookOrder)) ? $value3->BlogLookOrder : 5;
    $BlogLookFullWindow = ($value3->BlogLookFullWindow==1) ? 'checked' : '';
    $ImageViewFullWindow = ($value3->ImageViewFullWindow==1) ? 'checked' : '';
    $ImageViewFullScreen = ($value3->ImageViewFullScreen==1) ? 'checked' : '';
    $SliderThumbNav = ($value3->SliderThumbNav==1) ? 'checked' : '';

}

$AllowSortOptionsArray = explode(',',$AllowSortOptions);

//echo "source:".$OriginalSourceLinkInSlider;

$selectedRatingPositionGalleryLeft = ($RatingPositionGallery==1) ? "checked" : "";
$selectedRatingPositionGalleryCenter = ($RatingPositionGallery==2) ? "checked" : "";
$selectedRatingPositionGalleryRight = ($RatingPositionGallery==3) ? "checked" : "";

$selectedCommentPositionGalleryLeft = ($CommentPositionGallery==1) ? "checked" : "";
$selectedCommentPositionGalleryCenter = ($CommentPositionGallery==2) ? "checked" : "";
$selectedCommentPositionGalleryRight = ($CommentPositionGallery==3) ? "checked" : "";


$selectedTitlePositionGalleryLeft = ($TitlePositionGallery==1) ? "checked" : "";
$selectedTitlePositionGalleryCenter = ($TitlePositionGallery==2) ? "checked" : "";
$selectedTitlePositionGalleryRight = ($TitlePositionGallery==3) ? "checked" : "";

if(@$Field1IdGalleryView and @$Field1IdGalleryView!=0){$enabledTitlePositionGalleryLeft = 'enabled';}
else{$enabledTitlePositionGalleryLeft = 'disabled';}

$GalleryBackgroundColorFields = ($value3->ActivateGalleryBackgroundColor==0) ? 'disabled' : '' ;
//$ThumbLookFieldsChecked = ($value->RowLook==0) ? 'checked' : '' ;
$GalleryBackgroundColorStyle = ($value3->ActivateGalleryBackgroundColor==0) ? 'background-color:#e0e0e0;' : '' ;

//echo "<br>ThumbViewBorderOpacity: $ThumbViewBorderOpacity<br>";
//echo "<br>HeightViewBorderOpacity: $HeightViewBorderOpacity<br>";
//	echo "<br>RowViewBorderOpacity: $RowViewBorderOpacity<br>";

// Disable enable RowLook and ThumbLook Fields

$RowLookFields = ($value->RowLook==0) ? 'disabled' : '' ;
$RowLookFieldsStyle = ($value->RowLook==0) ? 'background-color:#e0e0e0;' : '' ;
$HeightLookFields = ($value->HeightLook==0) ? 'disabled' : '' ;
$HeightLookFieldsStyle = ($value->HeightLook==0) ? 'background-color:#e0e0e0;' : '' ;
$ThumbLookFields = ($value->ThumbLook==0) ? 'disabled' : '' ;
//$ThumbLookFieldsChecked = ($value->RowLook==0) ? 'checked' : '' ;
$ThumbLookFieldsStyle = ($value->ThumbLook==0) ? 'background-color:#e0e0e0;' : '' ;

// Disable enable RowLook Fields  --------- END

// set order

$selectGalleryLookOrder = $wpdb->get_results( "SELECT SliderLookOrder, ThumbLookOrder, HeightLookOrder, RowLookOrder  FROM $tablenameOptions WHERE id = '$galeryNR'" );

// Reihenfolge der Gallerien wird ermittelt

$order = array();

$selectGalleryLookOrder[0]->BlogLookOrder = $BlogLookOrder;

foreach($selectGalleryLookOrder[0] as $key => $value){
    $order[$value]=$key;
}

ksort($order);

// set order --- END

// Inform set or not

$checkInform = ($Inform==1) ? 'checked' : '' ;

$id = $galeryNR;


//Update 4.00: Single Pic View Prüfung

if($AllowGalleryScript!= 'checked' AND $FullSizeImageOutGallery != 'checked' AND $SinglePicView != 'checked' AND $OnlyGalleryView != 'checked'){

    $SinglePicView = "checked";

}

//Update 4.00: Single Pic View Prüfung --- ENDE


//echo $SinglePicView;


// Get email text options

$selectSQLemail = $wpdb->get_row( "SELECT * FROM $tablenameemail WHERE GalleryID = '$galeryNR'" );

$selectSQLmailConfirmation = $wpdb->get_row("SELECT * FROM $tablename_mail_confirmation WHERE GalleryID = '$galeryNR'" );

$mConfirmSendConfirm = ($selectSQLmailConfirmation->SendConfirm==1) ? 'checked' : '' ;

//$selectSQLmailGallery = $wpdb->get_row("SELECT * FROM $tablename_mail_gallery WHERE GalleryID = '$galeryNR'" );

/*$mGallerySendToImageOff = ($selectSQLmailGallery->SendToImageOff==1) ? 'checked' : '' ;
$mGallerySendToNotConfirmedUsers = ($selectSQLmailGallery->SendToNotConfirmedUsers==1) ? 'checked' : '' ;*/


//$content = (@$_POST['editpost']) ? @$_POST['editpost'] : $selectSQLemail->Content;
//$contentUserMail = $selectSQLemail->Content;
$contentUserMail = contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemail->Content);

// JSON options KORREKTUR SCRIPT HIER

$jsonOptionsFile = $upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryNR.'/json/'.$galeryNR.'-options.json';
$fp = fopen($jsonOptionsFile, 'r');
$jsonOptions = json_decode(fread($fp,filesize($jsonOptionsFile)),true);
fclose($fp);

$isModernOptionsNew = false;

if(empty($jsonOptions[$galeryID.'-u'])){

    $jsonOptionsNew = array();
    $jsonOptionsNew[$galeryNR] = $jsonOptions;
    $jsonOptionsNew[$galeryNR.'-u'] = $jsonOptions;
    $jsonOptionsNew[$galeryNR.'-nv'] = $jsonOptions;
    $jsonOptionsNew[$galeryNR.'-w'] = $jsonOptions;

    $jsonOptions = $jsonOptionsNew;
    $isModernOptionsNew = true;
}

// JSON options KORREKTUR SCRIPT HIER --- END

// get JSON PRO values here
// already converted for html output here (in check-language) if exists
$VotesPerUserAllVotesUsedHtmlMessage = (!empty($translations['pro']['VotesPerUserAllVotesUsedHtmlMessage'])) ? $translations['pro']['VotesPerUserAllVotesUsedHtmlMessage'] : '';

//$content = html_entity_decode(stripslashes($content));

//nl2br($contentBr);

// Get email text options --- ENDE

// get mail exception logs

$mailExceptions = '';
$fileName = md5(wp_salt( 'auth').'---cnglog---'.$GalleryID);
$fileMailExceptions = $uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/logs/errors/mail-'.$fileName.'.log';
if(file_exists($fileMailExceptions)){
    $mailExceptions = file_get_contents($fileMailExceptions);
}
// get mail exception logs --- END


// get possible domain mail ending
$bloginfo_wpurl = get_bloginfo('wpurl');
$cgYourDomainName = 'your domain name';

if(strpos($bloginfo_wpurl,'www.')!==false){
    $cgYourDomainName = 'your domain @'.substr($bloginfo_wpurl,strpos($bloginfo_wpurl,'www.')+4,strlen($bloginfo_wpurl));
}
// get possible domain mail ending --- END

require_once(dirname(__FILE__) . "/../nav-menu.php");

echo "<form action='?page=".cg_get_version()."/index.php&edit_options=true&option_id=$galeryNR' method='post' class='cg_load_backend_submit cg_load_backend_submit_save_data'>";


wp_nonce_field( 'cg_admin');

//echo '<input type="hidden" name="editOptions" value="true" >';
echo '<input type="hidden" name="option_id" value="'.$galeryNR.'" >';

//echo '<input type="hidden" id="checkLoginBgColor" value="'.$checkLoginBgColor.'" >';

$i=0;

echo <<<HEREDOC
<div id="cgGoTopOptions" class='cg_hide'>
^
</div>
<div id="cgOptionsLoader" class="cg_hide cg-lds-dual-ring-div-gallery-hide cg-lds-dual-ring-div-gallery-hide-mainCGallery">
    <div class="cg-lds-dual-ring-gallery-hide cg-lds-dual-ring-gallery-hide-mainCGallery">
    </div>
</div>
HEREDOC;

if(!empty($_POST['changeSize'])){

    echo "<p id='cg_changes_saved' style='font-size:18px;'><strong>Changes saved</strong></p>";

}


echo <<<HEREDOC

    <div id="cg_main_options" class="cg_hidden">
        <div id="cg_main_options_tab">
            <ul class="tabs" data-persist="true">
                <li class='cg_view_select cg_selected' data-view="#view1" data-count="1"><a data-view="#view1" data-href="cgViewHelper1">Gallery view options</a></li>
                <li class='cg_view_select' data-view="#view2" data-count="2"><a data-view="#view2" data-href="cgViewHelper2">Image view options</a></li>
                <li class='cg_view_select' data-view="#view3" data-count="3"><a data-view="#view3" data-href="cgViewHelper3">Gallery options</a></li>
                <li class='cg_view_select' data-view="#view4" data-count="4"><a data-view="#view4" data-href="cgViewHelper4">Voting options</a></li>
                <li class='cg_view_select' data-view="#view5" data-count="5"><a data-view="#view5" data-href="cgViewHelper5">Upload options</a></li>
                <li class='cg_view_select' data-view="#view6" data-count="6"><a data-view="#view6" data-href="cgViewHelper6">Registration options</a></li>
HEREDOC;
$styleTabContents="style='border-radius:none !important;position:relative;'";
echo <<<HEREDOC
                <div id="cg_main_options_tab_second_row">
                    <div id="cg_main_options_tab_second_row_inner">
                        <li class='cg_view_select' data-view="#view7" data-count="7"><a data-view="#view7" data-href="cgViewHelper7">Login options</a></li>
                        <li class='cg_view_select' data-view="#view8" data-count="8"><a data-view="#view8" data-href="cgViewHelper8">E-mail confirmation e-mail</a></li>
                        <li class='cg_view_select' data-view="#view9" data-count="9"><a data-view="#view9" data-href="cgViewHelper9">Image activation e-mail</a></li>
                        <li class='cg_view_select' data-view="#view10" data-count="10"><a data-view="#view10" data-href="cgViewHelper10">Translations</a></li>
                        <li class='cg_view_select' data-view="#view11" data-count="11"><a data-view="#view11" data-href="cgViewHelper11">Icons</a></li>
                        <li id="cgSaveOptionsNavButton"><input type="button" class="cg_backend_button_gallery_action" value="Save all options"></li>
                    </div>
                </div>
HEREDOC;

echo <<<HEREDOC
            </ul>
        </div>
        <div id="cg_main_options_content" class="tabcontents" $styleTabContents>
            <h4 id="view1" class="cg_view_header">Gallery view options</h4>
            
            
            
<div class="cg_short_code_multiple_pics_configuration_buttons">
    <div class="cg_short_code_multiple_pics_configuration cg_short_code_multiple_pics_configuration_cg_gallery cg_active"> cg_gallery</div>
    <div class="cg_short_code_multiple_pics_configuration cg_short_code_multiple_pics_configuration_cg_gallery_user" >cg_gallery_user</div>
    <div class="cg_short_code_multiple_pics_configuration cg_short_code_multiple_pics_configuration_cg_gallery_no_voting">cg_gallery_no_voting</div>
    <div class="cg_short_code_multiple_pics_configuration cg_short_code_multiple_pics_configuration_cg_gallery_winner">cg_gallery_winner</div>
</div>

<div style="
    text-align: center;
    margin-top: 20px;
    font-size: 14px;
    line-height: 20px;
"><b>NOTE:</b> "Gallery view options" can be configured for every gallery shortcode</div>
            
            
HEREDOC;


/*
 * $tinymceStyle = '<style type="text/css">
				   .wp-editor-area{height:300px;}
				   </style>';*/

/*$timymceSettings = array(
    'plugins' => "preview",
    'menubar' => "view",
    'toolbar' => "preview",
    'plugin_preview_width'=> 650,
    'selector' => "textarea"
);*/

/*$settingsHTMLarea = array(
    "media_buttons"=>false,
    'editor_class' => 'html-active',
    'default_post_edit_rows'=> 10,
    "textarea_name"=>'upload[]',
    "teeny" => true,
    "dfw" => true,
    'editor_css' => $tinymceStyle
);*/

include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-multiple-pics/shortcode-multiple-pics-cg-gallery.php');
include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-multiple-pics/shortcode-multiple-pics-cg-gallery-user.php');
include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-multiple-pics/shortcode-multiple-pics-cg-gallery-no-voting.php');
include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-multiple-pics/shortcode-multiple-pics-cg-gallery-winner.php');


echo <<<HEREDOC

                       <h4 id="view2" class="cg_view_header">Image view options</h4>
                       
                       
                       <div class="cg_short_code_single_pic_configuration_buttons">
    <div class="cg_short_code_single_pic_configuration cg_short_code_single_pic_configuration_cg_gallery cg_active">cg_gallery</div>
    <div class="cg_short_code_single_pic_configuration cg_short_code_single_pic_configuration_cg_gallery_user" >cg_gallery_user</div>
    <div class="cg_short_code_single_pic_configuration cg_short_code_single_pic_configuration_cg_gallery_no_voting">cg_gallery_no_voting</div>
    <div class="cg_short_code_single_pic_configuration cg_short_code_single_pic_configuration_cg_gallery_winner">cg_gallery_winner</div>
</div>
                    
                    
<div style="
    text-align: center;
    margin-top: 20px;
    font-size: 14px;
    line-height: 20px;
"><b>NOTE:</b> "Image view options" can be configured for every gallery shortcode</div>               

HEREDOC;

include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-single-pic/shortcode-single-pic-cg-gallery.php');
include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-single-pic/shortcode-single-pic-cg-gallery-user.php');
include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-single-pic/shortcode-single-pic-cg-gallery-no-voting.php');
include(__DIR__.'/shortcodes-configuration/shortcodes-configuration-single-pic/shortcode-single-pic-cg-gallery-winner.php');


echo <<<HEREDOC
            <h4 id="view3" class="cg_view_header">Gallery options</h4>
            <div class="cg_view cgGalleryOptions cgViewHelper3">
HEREDOC;


echo "<table>";


echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p><strong><u>Gallery name:</u></strong></p>';
echo '<input type="text" class="cg-long-input" id="GalleryName" name="GalleryName" maxlength="100" value="'.$GalleryName1.'">';
echo "</td>";
echo "</tr>";


echo "<tr><td colspan='2'>";
echo '<p><b><u>Photo contest start options for voting and uploading</u><br>cg_gallery_no_voting shortcode can be used to display gallery without voting</b></p>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Activate photo contest start time:<br/>(To rate images will be not possible.<br/>Does not work for Facebook like button.<br/>If not activated then photo contest ist started.)</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="ContestStart" id="ContestStart"  ' . @$ContestStart  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Select start day and time of photo contest (server time):<br/>(<strong>You select server time here. <br> Your current server time is: '.date('Y-m-d H:i').'<br>To refresh current server time reload this window.</strong>)</p>';
echo "</td>";
echo "<td id='cg_datepicker_table'>";
echo '<input type="text" autocomplete="off" class="'.$cgProFalse.'" id="cg_datepicker_start"  name="ContestStartTime" value="'.$ContestStartTime.'" >';
echo '<input type="hidden" id="cg_datepicker_start_value_to_set" value="'.$ContestStartTime.'" >';

echo '<input type="number" id="cg_date_hours_contest_start" class="cg_date_hours '.$cgProFalse.'" name="ContestStartTimeHours" placeholder="00" 
       min="-1" max="25" value="'.$ContestStartTimeHours.'" > : ';
echo '<input type="number" id="cg_date_mins_contest_start" class="cg_date_mins '.$cgProFalse.'" name="ContestStartTimeMins" placeholder="00" 
       min="-1" max="60" value="'.$ContestStartTimeMins.'" > '.$cgProFalseText.'';
echo "</td>";
echo "</tr>";


echo "<tr><td colspan='2'>";
echo '<p><b><u>Photo contest end options for voting and uploading</u><br>cg_gallery_no_voting shortcode can be used to display gallery without voting</b></p>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>End photo contest immediately:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="ContestEndInstant" class="'.$cgProFalse.'" id="ContestEndInstant"  ' . @$ContestEndInstant  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Activate photo contest end time:<br/>(To rate images will be not possible anymore.<br/>Does not work for Facebook like button.)</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="ContestEnd" id="ContestEnd"  ' . @$ContestEnd  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Select last day and time of photo contest (server time):<br/>(<strong>You select server time here. <br> Your current server time is: '.date('Y-m-d H:i').'<br>To refresh current server time reload this window.</strong>)</p>';
echo "</td>";
echo "<td id='cg_datepicker_table'>";
echo '<input type="text" autocomplete="off" class="'.$cgProFalse.'" id="cg_datepicker" name="ContestEndTime" value="'.$ContestEndTime.'" >';
echo '<input type="hidden" id="cg_datepicker_value_to_set" value="'.$ContestEndTime.'" >';
echo '<input type="number" id="cg_date_hours_contest_end" class="cg_date_hours '.$cgProFalse.'" name="ContestEndTimeHours" placeholder="00" 
       min="-1" max="25" value="'.$ContestEndTimeHours.'" > : ';
echo '<input type="number" id="cg_date_mins_contest_end" class="cg_date_mins '.$cgProFalse.'" name="ContestEndTimeMins" placeholder="00" 
       min="-1" max="60" value="'.$ContestEndTimeMins.'" > '.$cgProFalseText.'';
echo "</td>";
echo "</tr>";


echo "<tr><td colspan='2'>";
echo '<p><b><u>Gallery view options</u></b></p>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo "<p>Show permanent vote, comments and info in gallery view:<br/>(You see it by hovering if not activated.)</p>";
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="ShowAlways" ' . $selectedShowAlways . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Info position on gallery image:<br>(Enabled if you select "Show info in gallery"<br>in "Edit upload form" options first.)</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="TitlePositionGallery" class="TitlePositionGallery" ' . $selectedTitlePositionGalleryLeft . ' value="1"  ' . $enabledTitlePositionGalleryLeft . '>< left &nbsp;&nbsp;&nbsp;';
echo '<input type="radio" name="TitlePositionGallery" class="TitlePositionGallery" ' . $selectedTitlePositionGalleryCenter . ' value="2" ' . $enabledTitlePositionGalleryLeft . '> < center &nbsp;&nbsp;&nbsp;';
echo '<input type="radio" name="TitlePositionGallery" class="TitlePositionGallery" ' . $selectedTitlePositionGalleryRight . ' value="3" ' . $enabledTitlePositionGalleryLeft . '> < right ';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow only registered users to see the gallery:<br/>';
echo '(User have to be registered and<br> logged in to be able to see the gallery.)</p>';

echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'"  name="RegUserGalleryOnly" id="RegUserGalleryOnly" ' . @$RegUserGalleryOnly  . '> '.$cgProFalseText.' <br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";

echo '<p>Show text instead of gallery: '.$cgProFalseText.'</p>';
//wp_editor( $RegUserGalleryOnlyText, 'RegUserGalleryOnlyText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='RegUserGalleryOnlyText'  name='RegUserGalleryOnlyText'>$RegUserGalleryOnlyText</textarea>";

echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p><b><u>Comment Options</u></b></p>';
echo "</td>";
echo "<td>";
echo '';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow comments:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="AllowComments"  id="AllowComments"' . $selectedCheckComments . '><br/>';
echo "</td>";
echo "</tr>";


/*echo "<tr>";
echo "<td>";
echo '<p>Allow comment out of gallery:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="CommentsOutGallery"  id="CommentsOutGallery" ' . $selectedCommentsOutGallery . '><br/>';
echo "</td>";
echo "</tr>";*/

echo "<tr>";
echo "<td>";
echo '<p>Comments icon position on gallery image:</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="CommentPositionGallery" class="CommentPositionGallery" id="CommentPositionGalleryLeft" ' . $selectedCommentPositionGalleryLeft . '  value="1"> < left &nbsp;&nbsp;&nbsp;';
echo '<input type="radio" name="CommentPositionGallery" class="CommentPositionGallery" id="CommentPositionGalleryCenter" ' . $selectedCommentPositionGalleryCenter . '  value="2"> < center &nbsp;&nbsp;&nbsp;';
echo '<input type="radio" name="CommentPositionGallery" class="CommentPositionGallery" id="CommentPositionGalleryRight" ' . $selectedCommentPositionGalleryRight . '  value="3"> < right ';
echo "</td>";
echo "</tr>";






/*
echo "<tr>";
echo "<td>";
echo '<p>Allow Fb-Like:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="FbLike" ' . $selectedCheckFb  . '><br/>';
echo "</td>";
echo "</tr>"; */








echo "</table>";

echo <<<HEREDOC
 </div>
             <h4 id="view4" class="cg_view_header">Voting options</h4>

<div class="cg_view cgVotingOptions cgViewHelper4">
HEREDOC;

echo "<table>";


echo "<tr>";
echo "<td>";
echo '<p>Allow manipulate rating by administrator (you):<br>After activating and saving this option <br> just go "Back to gallery" and you will <br> be able to change rating of each image.</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="Manipulate" id="Manipulate" ' . @$Manipulate  . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p><b><u>User recognition methods</u></b></p>';
echo "</td>";
echo "<td>";
echo '';
echo "</td>";
echo "</tr>";

$userIP = cg_get_user_ip();

$userIPunknown = '';

if($userIP=='unknown'){
    $userIPunknown = "<br><span style='color:red;'>Users IP can not be tracked<br>because of your server system.<br>Your server provider track the IP in very unusual way.<br>
This recognition method would not work for you.<br>Please contact support@contest-gallery.com<br> and tell the name of your server provider<br>so it can be researched.</span>";
}

echo "<tr>";
echo "<td class='cg_vertical-align-top'>";
echo '<p class="cg_margin-bottom-5 cg_margin-top-0">Check by IP:<br><strong>(IP will be tracked always)
'.$userIPunknown.'</strong></p>';
echo "</td>";
echo "<td class='cg_vertical-align-top'>";
//if(!$cgProVersion){
//  $CheckIp = '';
//}
echo '<input type="radio" name="CheckMethod" class="CheckMethod" id="CheckIp" value="ip" ' . @$CheckIp  . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p class="cg_margin-bottom-5">Check by Cookie:<br><strong>(Cookie will be only set and tracked if this option is activated)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="CheckMethod" class="'.$cgProFalse.' CheckMethod" id="CheckCookie" value="cookie" ' . @$CheckCookie  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p class="cg_margin-top-0">Check Cookie alert message if user browser does not allow cookies:</p>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" placeholder="Please allow cookies to vote" id="CheckCookieAlertMessage" name="CheckCookieAlertMessage" maxlength="1000" value="'.$CheckCookieAlertMessage.'"> '.$cgProFalseText.'';
echo "</td>";

echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Check if is registered user:<br/>(User have to be registered<br> and logged in to be able to vote <br>User WordPress ID based voting  – uncheatable<br><strong>User WordPress ID will be always tracked<br>if user is logged in</strong>)</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="CheckMethod" class="'.$cgProFalse.' CheckMethod" id="CheckMethod" value="login" ' . @$CheckLogin  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p><b><u>Limit votes</u></b></p>';
echo "</td>";
echo "<td>";
echo '';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>One vote per category:<br><b>(For every category can be voted<br>only one time by a user.<br>Categories field with categories<br>has to be added in "Edit upload form".)</b></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="VotePerCategory"  id="VotePerCategory" ' . $VotePerCategory . '>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p class="cg_margin-top-0"><b>NEW!!!</b> Votes per category:<br><b>(0 or empty = no limit)</b></p>';
echo "</td>";
echo "<td>";
echo '<input type="text" class="'.$cgProFalse.'" name="VotesPerCategory" id="VotesPerCategory" maxlength="3" value="'.$VotesPerCategory.'"> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>One vote per picture:<br><b>(Every picture can be voted<br>only one time by a user)</b></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="IpBlock"  id="IpBlock" ' . $selectedCheckIp . '> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p class="cg_margin-top-0">Votes per user:<br><b>(0 or empty = no limit)</b></p>';
echo "</td>";
echo "<td>";
echo '<input type="text" class="'.$cgProFalse.'" name="VotesPerUser" id="VotesPerUser" maxlength="3" value="'.$VotesPerUser.'"> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";

echo '<p><b>NEW!</b> Show this HTML content instead of translation message when user used all votes: &nbsp;'.$cgProFalseText.'<br><b>(if empty then 
<a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="l_AllVotesUsed">translation</a> will be shown)</b></p>';
//wp_editor( $RegUserGalleryOnlyText, 'RegUserGalleryOnlyText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='VotesPerUserAllVotesUsedHtmlMessage'  name='VotesPerUserAllVotesUsedHtmlMessage'>$VotesPerUserAllVotesUsedHtmlMessage</textarea>";

echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Voting of self-added picture is not allowed:<br><b>User can not vote own uploaded image<br>Works only for voting recognition methods:<br>- Check by IP (images added since version 10.9.3.7)<br> - Check by registration</b></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="VoteNotOwnImage"  id="VoteNotOwnImage" '.$VoteNotOwnImage.'> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p><b><u>Voting configuration</u></b></p>';
echo "</td>";
echo "<td>";
echo '';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-vertical-align-top'>";
echo 'Allow vote via 1 star rating:';
echo "</td>";
echo "<td class='cg-info-container-reset-votes'>";
echo '<input type="checkbox" name="AllowRating2" id="AllowRating2" ' . $selectedCheckRating2 . '> &nbsp;&nbsp;&nbsp; 
<a class="cg-rating-reset" href="?page='.cg_get_version().'/index.php&edit_options=true&option_id='.$galeryNR.'&reset_votes2=true" id="cg_reset_votes2" >
<button type="button">Reset votes completely</button></a>&nbsp;&nbsp;&nbsp; <a class="cg-rating-reset"
 href="?page='.cg_get_version().'/index.php&edit_options=true&option_id='.$galeryNR.'&reset_users_votes2=true" id="cg_reset_users_votes2">
<button type="button">Reset users votes only</button></a><br/>';
echo '<a class="cg-rating-reset cg-rating-reset-administrator-votes"
 href="?page='.cg_get_version().'/index.php&edit_options=true&option_id='.$galeryNR.'&reset_admin_votes2=true" id="cg_reset_admin_votes2">
<button type="button">Reset administrator votes only</button></a><br/><br/>';

echo "<span class='cg-info-container' id='cg_reset_votes2_explanation' style='display: none;'>
- Images with 1 star votes counter will be deleted (starts with 0 again)<br>- All tracked users 1 star voting data for every image will be also deleted<br>- By Administrator manually added votes will be not deleted
</span>";

echo "<span class='cg-info-container' id='cg_reset_users_votes2_explanation' style='display: none;'>
- Images with 1 star votes counter will be not deleted<br>- All tracked users 1 star voting data for every image will be deleted<br>- Users can start vote again if their used all their votes<br>- By Administrator manually added votes will be not deleted
</span>";

echo "<span class='cg-info-container' id='cg_reset_admin_votes2_explanation' style='display: none;'>
- Images with 1 star votes counter will be not deleted<br>- All tracked users 1 star voting data for every image will be not deleted<br>- By administrator through manipulation added votes will be deleted
</span>";

echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-vertical-align-top'>";
echo 'Allow vote via 5 star rating:';
echo "</td>";
echo "<td class='cg-info-container-reset-votes'>";
echo '<input type="checkbox" name="AllowRating" id="AllowRating" ' . $selectedCheckRating . '> &nbsp;&nbsp;&nbsp; <a class="cg-rating-reset"
 href="?page='.cg_get_version().'/index.php&edit_options=true&option_id='.$galeryNR.'&reset_votes=true" id="cg_reset_votes">
<button type="button">Reset votes completely</button></a>&nbsp;&nbsp;&nbsp; <a class="cg-rating-reset" 
href="?page='.cg_get_version().'/index.php&edit_options=true&option_id='.$galeryNR.'&reset_users_votes=true" id="cg_reset_users_votes"><button type="button">Reset users votes only</button></a> <br/>';
echo '<a class="cg-rating-reset cg-rating-reset-administrator-votes"
  href="?page='.cg_get_version().'/index.php&edit_options=true&option_id='.$galeryNR.'&reset_admin_votes=true" id="cg_reset_admin_votes">
<button type="button">Reset administrator votes only</button></a><br/><br/>';


echo "<span class='cg-info-container' id='cg_reset_votes_explanation' style='display: none;'>
- Images with 5 stars votes counter will be deleted (starts with 0 again)<br>- All tracked users 5 stars voting data for every image will be also deleted<br>- By Administrator manually added votes will be not deleted
</span>";

echo "<span class='cg-info-container' id='cg_reset_users_votes_explanation' style='display: none;'>
- Images with 5 stars votes counter will be not deleted<br>- All tracked users 5 stars voting data for every image will be deleted<br>- Users can start vote again if their used all their votes<br>- By Administrator manually added votes will be not deleted
</span>";

echo "<span class='cg-info-container' id='cg_reset_admin_votes_explanation' style='display: none;'>
- Images with 5 stars votes counter will be not deleted<br>- All tracked users 5 stars voting data for every image will be not deleted<br>- By administrator through manipulation added votes will be deleted
</span>";


echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow vote out of gallery:<br><strong>(It is not necessary to open image for voting,<br>just vote out of gallery.)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="RatingOutGallery" id="RatingOutGallery" ' . $selectedRatingOutGallery . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Rating star position on gallery image:</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="RatingPositionGallery" class="RatingPositionGallery" ' . $selectedRatingPositionGalleryLeft . ' value="1"> < left &nbsp;&nbsp;&nbsp;';
echo '<input type="radio" name="RatingPositionGallery" class="RatingPositionGallery" ' . $selectedRatingPositionGalleryCenter . ' value="2"> < center &nbsp;&nbsp;&nbsp;';
echo '<input type="radio" name="RatingPositionGallery" class="RatingPositionGallery" ' . $selectedRatingPositionGalleryRight . ' value="3"> < right ';
echo "</td>";
echo "</tr>";



echo "<tr>";
echo "<td>";
echo '<p>Show only user votes:<br/>(User see only his votes not the whole rating)</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="ShowOnlyUsersVotes" id="ShowOnlyUsersVotes"' . @$ShowOnlyUsersVotes  . '> '.$cgProFalseText;
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Hide rating of a picture<br>until user voted for this picture:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="HideUntilVote" id="HideUntilVote"' . @$HideUntilVote  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Votes in time interval per user:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="VotesInTime" id="VotesInTime"' . @$VotesInTime  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Votes in time interval per user amount:<br><strong>(empty = 1)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="text" placeholder="1" class="'.$cgProFalse.'" name="VotesInTimeQuantity" id="VotesInTimeQuantity" maxlength="3" value="'.$VotesInTimeQuantity.'"> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Votes in time interval per user interval:<br/><strong>(Hours:Minutes)</strong></p>';
echo "</td>";
echo "<td id='cg_datepicker_table'>";
echo '<input type="number" id="cg_date_hours_vote_interval" class="cg_date_hours_unlimited '.$cgProFalse.'" name="cg_date_hours_vote_interval" placeholder="0" 
       min="-1" max="1000" value="'.$cg_date_hours_vote_interval.'" maxlength="3" style="width:60px;" > : ';
echo '<input type="number" id="cg_date_mins_vote_interval" class="cg_date_mins '.$cgProFalse.'" name="cg_date_mins_vote_interval" placeholder="00" 
       min="-1" max="60" value="'.$cg_date_mins_vote_interval.'" style="width:60px;" > '.$cgProFalseText.'';
echo "</td>";
echo "</tr>";

//VotesInTimeIntervalReadable VARCHAR(40) DEFAULT '',
//VotesInTimeIntervalAlertMessage VARCHAR(200)  DEFAULT '',

echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p class="cg_margin-top-0">Votes in time interval per user alert message:</p>';

echo '<input type="text" placeholder="You can vote only 1 time per day" class="'.$cgProFalse.' cg-long-input" name="VotesInTimeIntervalAlertMessage" id="VotesInTimeIntervalAlertMessage" maxlength="200" value="'.$VotesInTimeIntervalAlertMessage.'"> '.$cgProFalseText;
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Delete votes:<br>(Frontend users can delete their votes<br>and give them to another picture.) </p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="MinusVote" id="MinusVote"' . @$MinusVote  . '> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

//Facebook Like button options

echo "<tr>";
echo "<td>";
echo '<p><br><b><u>Facebook like button options</u></b></p>';
echo "</td>";
echo "<td>";
echo '';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Vote via Facebook like button<br><b>(New fields will be added to images<br> backend area and also new field types<br> will be added to upload form<br> if activated.<br>Upload form field types are connected<br>to images backend area fields.)</b>:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="FbLike" id="FbLike" ' . @$selectedCheckFbLike . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show Facebook like button out of gallery:<br>(Slower browser loading of gallery.<br> Needs more computing power.<br/>Pagination with not so many images<br/>at one step is better in that case.<br/>Will be not shown in small<br>images overview of slider.)</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="FbLikeGallery" id="FbLikeGallery" ' . @$selectedCheckFbLikeGallery . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Hide Facebook share button:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="FbLikeNoShare"  id="FbLikeNoShare" ' . $FbLikeNoShare . '> '.$cgProFalseText;
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show Facebook share button only:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="FbLikeOnlyShare"  id="FbLikeOnlyShare" ' . $FbLikeOnlyShare . '> '.$cgProFalseText;
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td colspan='2' class='cg-small-textarea-container'>";
echo '<p>Gallery shortcode URL for Facebook share button</p>';
$FbLikeGoToGalleryLinkPlaceholder = site_url().'/';
echo "<input type='text' class='$cgProFalse cg-long-input' name='FbLikeGoToGalleryLink' id='FbLikeGoToGalleryLink' maxlength='1000' placeholder='$FbLikeGoToGalleryLinkPlaceholder' value='$FbLikeGoToGalleryLink'> $cgProFalseText";
echo "<br>(It will be forwarded to this page when Facebook share button is used.)";
echo "<br>";
echo "<br>";
echo "</td>";
echo "</tr>";


//Facebook Like button options --- ENDE


/*
echo "<tr>";
echo "<td>";
echo '<p>Allow Fb-Like:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="FbLike" ' . $selectedCheckFb  . '><br/>';
echo "</td>";
echo "</tr>"; */

echo "</table>";

echo <<<HEREDOC
 </div>
             <h4 id="view5" class="cg_view_header">Upload options</h4>

			   <div class="cg_view cgUploadOptions cgViewHelper5">
HEREDOC;

echo "<table>";

/*echo "<tr><td>";
//echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
echo '<p><b><u>Upload options</u></b></p>';

echo "</td>";
echo "</tr>";*/
echo "<tr>";
echo "<td>";
echo '<p>Automatically activate users images after<br> frontend upload:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="ActivateUpload" ' . $ActivateUpload  . '><br/>';
echo "</td>";
echo "</tr>";
echo "</table>";
echo "<hr>";
echo "<table>";
echo "<tr>";
echo "<td colspan='2'>";
echo '<p id="cgInGalleryUploadFormConfiguration"><strong><u>In gallery upload form text configuration</u></strong></p>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin-top:0;">In gallery upload form button:</p>';
echo "</td>";
echo "<td>";
echo '<a class="cg_no_outline_and_shadow_on_focus" href="#cgInGalleryUploadFormButton"  style="margin-top:0;"><p style="margin-top:0;">Can be activated here...</p></a>';
echo "</td>";
echo "</tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p>Confirmation text after upload:</p>';
//wp_editor( $GalleryUploadConfirmationText, 'GalleryUploadConfirmationText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='GalleryUploadConfirmationText'  name='GalleryUploadConfirmationText'>$GalleryUploadConfirmationText</textarea>";

echo "<br>";
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td  class='cg-small-textarea-container' colspan='2'>";
echo '<p>Text before upload form:</p>';
//wp_editor( $GalleryUploadTextBefore, 'GalleryUploadTextBefore',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='GalleryUploadTextBefore'  name='GalleryUploadTextBefore'>$GalleryUploadTextBefore</textarea>";

echo "<br>";

echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p>Text after upload form:</p>';
//wp_editor( $GalleryUploadTextAfter, 'GalleryUploadTextAfter',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='GalleryUploadTextAfter'  name='GalleryUploadTextAfter'>$GalleryUploadTextAfter</textarea>";
echo "</td>";
echo "</tr>";

echo "</table>";

echo "<br>";
echo "<hr>";

echo "<table>";
echo "<tr>";
echo "<td colspan='2'>";
echo '<p><strong><u>Upload form shortcode configuration</u></strong></p>Is not for in gallery upload form.<br> It is for upload form shortcode:<br> [cg_users_upload id="'.$galeryNR.'"]</p>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td >";
echo '<p>Forward to another page after upload:</p>';
echo "</td>";
echo "<td >";
echo "<input id='forward' type='checkbox' name='forward' $ForwardUploadURL >";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2' >";
echo '<p class="cg_margin-top-0">Forward to URL:</p>';
//wp_editor( $Forward_URL, 'forward_url',  $settingsHTMLarea);
echo '<input id="forward_url" class="cg-long-input cg_margin-bottom-15" placeholder="'.get_site_url().'" type="text" name="forward_url" maxlength="999" value="'.$Forward_URL.'" />';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Confirmation text on same page after upload:</p>';
echo "</td>";
echo "<td>";
echo "<input id='cg_confirm_text' type='checkbox' name='cg_confirm_text' $ForwardUploadConf >";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Show upload form again after upload:<br>(Under the confirmation text)</p>';
echo "</td>";
echo "<td>";
echo "<input id='ShowFormAfterUpload' type='checkbox' name='ShowFormAfterUpload' $ShowFormAfterUpload >";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2' >";
echo '<p class="cg_margin-top-0">Confirmation text after upload:</p>';
//wp_editor( $Confirmation_Text, 'confirmation_text',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='confirmation_text'  name='confirmation_text'>$Confirmation_Text</textarea>";

echo "</td>";
echo "</tr>";

echo "</table>";
echo "<br>";
echo "<hr>";

echo "<table>";

echo "<tr><td>";
//echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
echo '<p style="margin:0;"><b><u>Limit uploads and user recognition methods</u></b></p>';

echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p >Uploads per user<br/><strong>(0 or empty = no limit)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input class="'.$cgProFalse.'" id="RegUserMaxUpload" type="text" name="RegUserMaxUpload" value="'.$RegUserMaxUpload.'" maxlength="20" > '.$cgProFalseText.' <br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg_vertical-align-top'>";
echo '<p class="cg_margin-bottom-5" style="margin-top:15px;">Check by IP:<br><strong>(IP will be tracked always)</strong></p>';
echo "</td>";
echo "<td class='cg_vertical-align-top' style='padding-top:18px;'>";
//if(!$cgProVersion){
//  $CheckIp = '';
//}
echo '<input type="radio" name="RegUserUploadOnly" class="'.$cgProFalse.' CheckMethodUpload" id="CheckIpUpload" value="3" ' . @$CheckIpUpload  . ' '.$checkIpCheckUpload.'> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p class="cg_margin-bottom-5">Check by Cookie:<br><strong>(Cookie will be only set and tracked if this option is activated. Will be not set if administrator uploads images in WordPress backend area.)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="RegUserUploadOnly" class="'.$cgProFalse.' CheckMethodUpload" id="CheckCookieUpload" value="2" ' . @$CheckCookieUpload  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p class="cg_margin-top-0">Check Cookie alert message if user browser does not allow cookies:</p>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" placeholder="Please allow cookies to upload" id="UploadRequiresCookieMessage" name="UploadRequiresCookieMessage" maxlength="1000" value="'.$UploadRequiresCookieMessage.'"> '.$cgProFalseText.'';
echo "</td>";

echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Check if is registered user:<br/>(User have to be registered<br> and logged in to be able to upload.<br><strong>User WordPress ID will be always tracked if user is logged in.</strong>)</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="RegUserUploadOnly" class="'.$cgProFalse.' CheckMethodUpload" id="CheckLoginUpload" value="1" ' . @$CheckLoginUpload  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";

echo '<p>Show text instead of upload form<br>if user is not logged in: '.$cgProFalseText.'</p>';
//wp_editor( $RegUserUploadOnlyText, 'RegUserUploadOnlyText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='RegUserUploadOnlyText'  name='RegUserUploadOnlyText'>$RegUserUploadOnlyText</textarea>";

echo "</td>";
echo "</tr>";
echo "</table>";

echo "<br>";
echo "<hr>";
echo "<table>";
// Restrict Upload for images

// Maximal möglich eingestellter Upload wird ermittelt
$upload_max_filesize = (int)(ini_get('upload_max_filesize'));
$post_max_size = (int)(ini_get('post_max_size'));
echo "<tr><td>";
//echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
echo '<p><b><u>Image size upload options</u></b></p>';

echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Restrict frontend upload size:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" id="ActivatePostMaxMB" name="ActivatePostMaxMB" ' . @$ActivatePostMaxMB  . '><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td id='cgMaximumUploadFileSizeInMB'>";
echo '<p>Maximum upload size in MB per image:<br/>(If empty then no restrictions)<br/>';

echo "<br><span style='position: relative;'>Maximum <b>upload_max_filesize</b><br>in your PHP configuration: <b>$upload_max_filesize MB</b> 
<span class=\"cg-info-icon\"><b><u>info</b></u></span>
 <span class=\"cg-info-container\" style=\"top: 47px;left: 180px;display: none;\">Maximum upload size per image<br><br>To increase in .htaccess file use:<br><b>php_value upload_max_filesize 10MB</b> (example, no equal to sign!)
 <br>To increase in php.ini file use:<br><b>upload_max_filesize = 10MB</b> (example, equal to sign required!)<br><br><b>Some server providers does not allow manually increase in files.<br>It has to be done in providers backend or they have to be contacted.</b></span>
 </span><br><br>";

echo "<span style='position: relative;'>Maximum <b>post_max_size</b><br>in your PHP configuration: <b>$post_max_size MB</b>
<span class=\"cg-info-icon\"><b><u>info</b></u></span>
 <span class=\"cg-info-container\" style=\"top: 47px;left: 180px;display: none;\">Describes the maximum size of a post which can be done when a form submits.<br>
 Example: you try to upload 3 images with each 3MB and post_max_size is 6MB, then it will not work.<br><br>To increase in htaccess file use:<br><b>php_value post_max_size 10MB</b> (example, no equal to sign!)
 <br>To increase in php.ini file use:<br><b>post_max_size = 10MB</b> (example, equal to sign required!)<br><br><b>Some server providers does not allow manually increase in files.<br>It has to be done in providers backend or they have to be contacted.</b></span>
 </span>";

echo "</td>";
echo "<td style=\"
    vertical-align: top;
    padding-top: 10px;
\">";
echo '<input id="PostMaxMB" type="text" name="PostMaxMB" value="'.$PostMaxMB.'" maxlength="20" style="width:width:300px;" ><br/>';
echo "</td>";
echo "</tr>";

// Restrict Upload for images --- ENDE



// Activate Bulk Upload for images

echo "<tr>";
echo "<td>";
echo '<p>Activate bulk (multiple images) upload in frontend:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" id="ActivateBulkUpload" name="ActivateBulkUpload" ' . @$ActivateBulkUpload  . '><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum number of images for bulk upload<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="BulkUploadQuantity" type="text" name="BulkUploadQuantity" value="'.$BulkUploadQuantity.'" maxlength="20" ><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Minimum number of images for bulk upload (If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="BulkUploadMinQuantity" type="text" name="BulkUploadMinQuantity" value="'.$BulkUploadMinQuantity.'" maxlength="20" ><br/>';
echo "</td>";
echo "</tr>";

// Activate Bulk Upload for images --- ENDE


echo "<tr>";
echo "<td>";
echo '<p>Restrict resolution<br> for uploaded JPG pics</p>';
echo '<p style="padding-right:35px;" class="cg-allow-res-note"><span style="font-weight:bold;color:red;">Pay attention:</span> if resolution of an image is to high some servers have not enough power to convert that to lower
resoultions. Official WordPress Api which is used by plugin converts every uploaded image
to lower resolution. Then image with required resolution can be taken to reduce traffic and image load in frontend.
You have to find out by testing on yourself what resolution your server can handle. If your server can not handle the resolution it will lead in some timeout or overload error when uploading.</p>';
echo "</td>";
echo "<td>";
echo "<input id='allowRESjpg' type='checkbox' class='cg-allow-res-checkbox' name='MaxResJPGon' $MaxResJPGon >";
echo '<div id="cg_questionJPG" style="display:inline;cursor:pointer;"><p style="font-size:18px;display:inline;">&nbsp;<a><b>info</b></a></p></div>';
echo "<div id='cg_answerJPG' style='position:absolute;margin-left:-185px;width:460px;background-color:white;border:1px solid;padding:5px;display:none;'>";
echo "This allows you to restrict the resolution of the pictures which will be uploaded in frontend. It depends on your web hosting provider how big resolution ca be be for uploaded pics.";
echo " If your webhosting service is not so powerfull then you should use this restriction.</div>";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum resolution width for JPGs in pixel:<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="MaxResJPGwidth" type="text" name="MaxResJPGwidth" value="'.$MaxResJPGwidth.'" maxlength="20"  ><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum resolution height for JPGs in pixel:<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="MaxResJPGheight" type="text" name="MaxResJPGheight" value="'.$MaxResJPGheight.'" maxlength="20" ><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Restrict resolution<br> for uploaded PNG pics</p>';
echo '<p style="padding-right:35px;" class="cg-allow-res-note"><span style="font-weight:bold;color:red;">Pay attention:</span> if resolution of an image is to high some servers have not enough power to convert that to lower
resoultions. Official WordPress Api which is used by plugin converts every uploaded image
to lower resolution. Then image with required resolution can be taken to reduce traffic and image load in frontend.
You have to find out by testing on yourself what resolution your server can handle. If your server can not handle the resolution it will lead in some timeout or overload error when uploading.</p>';
echo "</td>";
echo "<td>";
echo "<input id='allowRESpng' type='checkbox' class='cg-allow-res-checkbox' name='MaxResPNGon' $MaxResPNGon >";
echo '<div id="cg_questionPNG" style="display:inline;cursor:pointer;"><p style="font-size:18px;display:inline;">&nbsp;<a><b>info</b></a></p></div>';
echo "<div id='cg_answerPNG' style='position:absolute;margin-left:-185px;width:460px;background-color:white;border:1px solid;padding:5px;display:none;'>";
echo "This allows you to restrict the resolution of the pictures which will be uploaded in frontend. It depends on your web hosting provider how big resolution ca be be for uploaded pics.";
echo " If your webhosting service is not so powerfull then you should use this restriction.</div>";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum resolution width for PNGs in pixel:<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="MaxResPNGwidth" type="text" name="MaxResPNGwidth" value="'.$MaxResPNGwidth.'" maxlength="20" ><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum resolution height for PNGs in pixel:<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="MaxResPNGheight" type="text" name="MaxResPNGheight" value="'.$MaxResPNGheight.'" maxlength="20"  ><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Restrict resolution<br> for uploaded GIF pics</p>';
echo '<p style="padding-right:35px;" class="cg-allow-res-note"><span style="font-weight:bold;color:red;">Pay attention:</span> if resolution of an image is to high some servers have not enough power to convert that to lower
resoultions. Official WordPress Api which is used by plugin converts every uploaded image
to lower resolution. Then image with required resolution can be taken to reduce traffic and image load in frontend.
You have to find out by testing on yourself what resolution your server can handle. If your server can not handle the resolution it will lead in some timeout or overload error when uploading.</p>';
echo "</td>";
echo "<td>";
echo "<input id='allowRESgif' type='checkbox' class='cg-allow-res-checkbox' name='MaxResGIFon' $MaxResGIFon >";
echo '<div id="cg_questionGIF" style="display:inline;cursor:pointer;"><p style="font-size:18px;display:inline;">&nbsp;<a><b>info</b></a></p></div>';
echo "<div id='cg_answerGIF' style='position:absolute;margin-left:-185px;width:460px;background-color:white;border:1px solid;padding:5px;display:none;'>";
echo "This allows you to restrict the resolution of the pictures which will be uploaded in frontend. It depends on your web hosting provider how big resolution ca be be for uploaded pics.";
echo " If your webhosting service is not so powerfull then you should use this restriction.</div>";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum resolution width for GIFs in pixel:<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="MaxResGIFwidth" type="text" name="MaxResGIFwidth" value="'.$MaxResGIFwidth.'" maxlength="20"  ><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Maximum resolution height for GIFs in pixel:<br/>(If empty then no restrictions)</p>';
echo "</td>";
echo "<td>";
echo '<input id="MaxResGIFheight" type="text" name="MaxResGIFheight" value="'.$MaxResGIFheight.'" maxlength="20" ><br/>';
echo "</td>";
echo "</tr>";
echo "</table>";

echo "<br>";
echo "<hr>";

echo "<table>";
echo "<tr>";
echo "<td colspan='2'>";
echo '<p><strong><u>Modify image name frontend upload</u></strong></p>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Modify image name frontend upload:</p>';
echo "</td>";
echo "<td>";
echo "<input id='CustomImageName' type='checkbox' class='$cgProFalse' name='CustomImageName' $CustomImageName > $cgProFalseText";
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Select one of following possible image name options:<br>(<b>If GalleryName, WpUserId, WpUserName<br>not exists, then it will be empty</b>)</p>';
echo "</td>";
echo "<td>";
echo "<select name='CustomImageNamePath' id='CustomImageNamePath' class='$cgProFalse'>";

$CustomImageNamePathSelectedValuesArray = array(
    'GalleryId-ImageName','GalleryName-ImageName','WpUserId-ImageName','WpUserName-ImageName',
    'GalleryId-WpUserId-ImageName','GalleryId-WpUserName-ImageName',
    'GalleryName-WpUserId-ImageName','GalleryName-WpUserName-ImageName',
    'WpUserId-GalleryId-ImageName','WpUserId-GalleryName-ImageName',
    'WpUserName-GalleryId-ImageName','WpUserName-GalleryName-ImageName'
);

foreach($CustomImageNamePathSelectedValuesArray as $CustomImageNamePathArrayValue){
    $CustomImageNamePathArrayValueSelected = '';
    if($CustomImageNamePathArrayValue==$CustomImageNamePath){
        $CustomImageNamePathArrayValueSelected = 'selected';
    }
    echo "<option value='$CustomImageNamePathArrayValue' $CustomImageNamePathArrayValueSelected >$CustomImageNamePathArrayValue</option>";
}

echo "</select> $cgProFalseText";
echo "</td>";
echo "</tr>";


echo "<table>";

echo "<br>";
echo "<hr>";

echo "<table>";
echo "<tr>";
echo "<td colspan='2'>";
echo '<p><strong><u>NEW! Delete by frontend user deleted images from storage also</u></strong></p>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p><b>NEW!</b> When <b>[cg_gallery_user id="'.$GalleryID.'"]</b> shortcode<br>is used and user delete images in frontend<br>images should be deleted from storage too:<br><b>(from storage deleted images can not be restored<br>they are permanently deleted)</b></p>';
echo "</td>";
echo "<td>";
echo "<input id='DeleteFromStorageIfDeletedInFrontend' type='checkbox' name='DeleteFromStorageIfDeletedInFrontend' $DeleteFromStorageIfDeletedInFrontend >";
echo "</td>";
echo "</tr>";

echo "<table>";

echo "<br>";
echo "<hr>";

echo "<table>";
echo "<tr>";
echo "<td colspan='2'>";
echo '<p><strong><u>E-mail to administator after upload</u></strong></p>';

if(strpos($mailExceptions,'E-mail to administrator after upload') !== false){
    echo "<div style=\"width:330px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_warning\" type=\"button\" value=\"There were mail exceptions for this mailing type\" style=\"width:330px;\"></a>
</div>";
}else{
    echo "<div style=\"width:280px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_success\" type=\"button\" value=\"No mail exceptions for this mailing type\" style=\"width:280px;\"></a>
</div>";
}

echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Inform admin after upload in frontend:</p>';
echo "</td>";
echo "<td>";
echo "<input id='InformAdmin' type='checkbox' class='$cgProFalse' name='InformAdmin' $InformAdmin > $cgProFalseText";
echo "</td>";
echo "</tr>";
echo "<tr><td colspan='2'>";
// Wenn aktiviert werden die User beim Activaten benachrichtigt
/*echo "<div>";
echo "<br/>";
echo '<input type="text" hidden name="id" value="' . @$id . '" method="post" >';
echo 'Inform users when activate pictures:';
echo '&nbsp;&nbsp;<input type="checkbox" name="inform"  value="1" '.$checkedInform.'><br/>';
echo "</div>";*/
// Absender Feld
echo "<div>";
echo 'Header (like your company name or something like that, not an e-mail):<br/>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="from" id="cgInformAdminFrom" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemailAdmin->Admin).'"  maxlength="1000" > '.$cgProFalseText.'<br/>';
echo "</div>";

// Admin Mail
echo "<div>";
echo "<br/>";

echo 'Admin mail (To):<br/><span class="cg_mail_note"><span class="cg_color_red">NOTE:</span> relating testing - e-mail where is send to should not contain '.$cgYourDomainName.'.<br>Many servers can not send to own domain.</span>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="AdminMail" id="cgInformAdminAdminMail" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemailAdmin->AdminMail).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";

// Reply Feld
echo "<div>";
echo "<br/>";
echo 'Reply mail (address From):<br/><b>(Should not be the same as "Admin mail")</b>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="reply" id="cgInformAdminReply" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemailAdmin->Reply).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";

// CC Feld
echo "<div>";
echo "<br/>";
echo 'Cc mail:<br/><b>(Should not be the same as "Reply mail")</b><br/>';
echo '<small>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com)</small><br>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="cc" id="cgInformAdminCc" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemailAdmin->CC).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// BCC Feld
echo "<div>";
echo "<br/>";
echo 'Bcc mail:<br/><b>(Should not be the same as "Reply mail")</b><br/>';
echo '<small>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com)</small><br>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="bcc"  id="cgInformAdminBcc" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemailAdmin->BCC).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";

// Header Feld
echo "<div>";
echo "<br/>";
echo "<div id='answerUrl' style='position:absolute;margin-left:55px;width:200px;background-color:white;border:1px solid;padding:5px;display:none;'>Fill in this field the url of the ";
echo "site where you inserted the short code of this gallery.</div>";
echo 'Subject:<br/>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="header" id="cgInformAdminHeader" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemailAdmin->Header).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// URL Feld
/*
echo "<div style='position:fix;'>";
echo "<br/>";
echo "<div id='answerLink' style='position:absolute;margin-left:315px;width:440px;background-color:white;border:1px solid;padding:5px;display:none;'>";
echo "You have to fill the url in the field abovve where you inserted the shortcode of this gallery. Then you have to put this variable in the editor. If user has an e-mail he will and inform user option is activated";
echo "then user will receive the url of their image which have been activated. Test it.</div>";
echo '<div id="questionUrl" style="display:inline;">Url: <a><b>?</b></a></div><br/>';
echo '<input type="text" name="url" value="'.$selectSQLemailAdmin->URL.'" size="112" maxlength="110" '.@$AllowGalleryScript.' ><br/>';
//echo $inputUrlLink;
echo 'Put this variable in the editor: <b>$url$</b> &nbsp; <div  id="questionLink" style="display:inline;width:15px;height:18px;" ><a><b>?</b></a></div>';
echo "</div>";
echo "<div>";
echo "<br>";
echo "</div>";		*/

// TinyMCE Editor
echo "<div style='' class='cg-small-textarea-container $cgProFalseContainer'>";
echo '<p><br>Mail content: '.$cgProFalseText.'</p>';
echo "<br>(Use <strong>\$info$</strong> in the editor<br/> if you like to attach user info)</p>";

$editor_id = 'InformAdminText';

// TINY MCE Settings here
$settings = array(
    "media_buttons"=>false,
    "teeny" => true,
    'default_post_edit_rows'=> 10
);

//wp_editor( $ContentAdminMail, 'InformAdminText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='InformAdminText'  name='InformAdminText'>$ContentAdminMail</textarea>";

echo "</div>";

// Speichern Feld
echo "<div>";
echo "<br/>";
echo '</div>';
echo "</td>";
echo "</table>";
echo "</div>";


echo <<<HEREDOC
            <h4 id="view6" class="cg_view_header">Registration options</h4>
	<div class="cg_view cgRegistrationOptions cgViewHelper6">
HEREDOC;



echo "<table>";
/*echo "<tr><td>";
//echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
echo '<p><b><u>Upload options</u></b></p>';

echo "</td>";
echo "</tr>";*/

echo "<tr>";
echo "<td>";
echo '<p>Select user role group<br>for registered users over Contest Gallery:</p>';
echo "</td>";
echo "<td>";
//echo '<input type="checkbox" class="'.$cgProFalse.'" name="ActivateUpload" ' . @$ActivateUpload  . '> '.$cgProFalseText.' <br/>';
echo "<select name='RegistryUserRole'>";
$roles = get_editable_roles();

// show as last!!!!

$wordPressRolesAndContestGalleryRoleKeys = ["contest_gallery_user","subscriber", "contributor", "editor", "author", "administrator"];

$cgRegistryUserRoleSelected = ($RegistryUserRole=='contest_gallery_user') ? 'selected' : '';
echo "<option value='contest_gallery_user' $cgRegistryUserRoleSelected>Contest Gallery User</option>";

foreach($roles as $keyOfRole => $roleValues){

    if(in_array($keyOfRole,$wordPressRolesAndContestGalleryRoleKeys)){
        continue;
    }
    $otherRegistryUserRoleSelected = ($RegistryUserRole==$keyOfRole) ? 'selected' : '';
    echo "<option value='$keyOfRole' $otherRegistryUserRoleSelected>".$roleValues['name']."</option>";

    // subscriber, contributor, editor, author, administrator

}

$subscriberRegistryUserRoleSelected = ($RegistryUserRole=='subscriber') ? 'selected' : '';
echo "<option value='subscriber' $subscriberRegistryUserRoleSelected>Subscriber</option>";
$contributorRegistryUserRoleSelected = ($RegistryUserRole=='contributor') ? 'selected' : '';
echo "<option value='contributor' $contributorRegistryUserRoleSelected>Contributor</option>";
$editorRegistryUserRoleSelected = ($RegistryUserRole=='editor') ? 'selected' : '';
echo "<option value='editor' $editorRegistryUserRoleSelected>Editor</option>";
$authorRegistryUserRoleSelected = ($RegistryUserRole=='author') ? 'selected' : '';
echo "<option value='author' $authorRegistryUserRoleSelected>Author</option>";
$administratorRegistryUserRoleSelected = ($RegistryUserRole=='administrator') ? 'selected' : '';
echo "<option value='administrator' $administratorRegistryUserRoleSelected>Administrator</option>";

if(empty($cgRegistryUserRoleSelected) and
    empty($otherRegistryUserRoleSelected) and
    empty($subscriberRegistryUserRoleSelected) and
    empty($contributorRegistryUserRoleSelected) and
    empty($editorRegistryUserRoleSelected) and
    empty($authorRegistryUserRoleSelected) and
    empty($administratorRegistryUserRoleSelected)
){
    echo "<option value='' selected>No role</option>";
}

echo "</select>";

echo "</td>";
echo "</tr>";
echo "</table>";

echo "<hr>";

echo "<table>";

echo "<tr><td>";
//echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
echo '<p><b><u>Registration options</u></b></p>';

echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Login user immediately after registration:<br><b>(User account will be created<br>right after registration and user will be logged in.<br>
User has not to confirm e-mail to be able to login.<br>Confirmation e-mail will be sent additionally.)</b></p>';
echo "</td>";
echo "<td>";
echo "<input id='RegMailOptional' type='checkbox' class='$cgProFalse' name='RegMailOptional' $RegMailOptional > $cgProFalseText";
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";
echo '<p>Confirmation text after registration: '.$cgProFalseText.' </p>';
//wp_editor( $ForwardAfterRegText, 'ForwardAfterRegText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='ForwardAfterRegText'  name='ForwardAfterRegText'>$ForwardAfterRegText</textarea>";

echo "</td>";
echo "</tr>";
echo "<tr>";

echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";
echo '<p>Confirmation text after e-mail confirmation: '.$cgProFalseText.' </p>';
//wp_editor( $TextAfterEmailConfirmation, 'TextAfterEmailConfirmation',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='TextAfterEmailConfirmation'  name='TextAfterEmailConfirmation'>$TextAfterEmailConfirmation</textarea>";

echo "</td>";

echo "</tr>";
echo "</table>";


echo  "<br/>";
echo  "<hr/>";

echo "<table style='background-color:white;' width='884px;'>";
echo "<tr>";
echo "<td>";
echo '<p>Hide registration form if user is logged in:</p>';
echo "</td>";
echo "<td>";
echo "<input id='HideRegFormAfterLogin' type='checkbox' class='$cgProFalse' name='HideRegFormAfterLogin' $HideRegFormAfterLogin > $cgProFalseText";
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show text instead:</p>';
echo "</td>";
echo "<td>";
echo "<input id='HideRegFormAfterLoginShowTextInstead' type='checkbox' class='$cgProFalse' name='HideRegFormAfterLoginShowTextInstead' $HideRegFormAfterLoginShowTextInstead > $cgProFalseText";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";
echo '<p class="cg_margin-top-10">Text to show:</p>';
//wp_editor( $HideRegFormAfterLoginTextToShow, 'HideRegFormAfterLoginTextToShow',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='HideRegFormAfterLoginTextToShow'  name='HideRegFormAfterLoginTextToShow'>$HideRegFormAfterLoginTextToShow</textarea>";

echo "</td>";
echo "</tr>";
echo "</table>";

echo  "<br/>";
echo  "<hr/>";
echo "<div>";
echo "<p></p>";
echo "</div>";

echo "<div>";
echo "<br/>";
echo '<strong><u>Confirmation e-mail options</u></strong><br/>';
echo '<span class="cg_mail_note"><span class="cg_color_red">NOTE:</span> relating testing - e-mail where is send to should not contain '.$cgYourDomainName.'.<br>Many servers can not send to own domain.</span>';

if(strpos($mailExceptions,'User registration e-mail') !== false){
    echo "<div style=\"width:330px;margin-top:18px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_warning\" type=\"button\" value=\"There were mail exceptions for this mailing type\" style=\"width:330px;\"></a>
</div>";
}else{
    echo "<div style=\"width:280px;margin-top:18px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_success\" type=\"button\" value=\"No mail exceptions for this mailing type\" style=\"width:280px;\"></a>
</div>";
}

echo "</div>";

// Absender Feld
echo "<div>";
echo "<br/>";
echo 'Header (like your company name or something like that, not an e-mail):<br/>';
echo '<input type="text" name="RegMailAddressor" class="cg-long-input" value="'.$RegMailAddressor.'"  maxlength="1000" ><br/>';
echo "</div>";

// Reply Feld
echo "<div>";
echo "<br/>";
echo 'Reply mail (address From):<br/>';
echo '<input type="text" name="RegMailReply" class="cg-long-input" value="'.$RegMailReply.'"  maxlength="1000"><br/>';
echo "</div>";

// Subject Feld
echo "<div>";
echo "<br/>";
echo "<div id='answerUrl' style='position:absolute;margin-left:55px;width:200px;background-color:white;border:1px solid;padding:5px;display:none;'>Fill in this field the url of the ";
echo "site where you inserted the short code of this gallery.</div>";
echo 'Subject:<br/>';
echo '<input type="text" name="RegMailSubject" class="cg-long-input" value="'.$RegMailSubject.'"  maxlength="1000"><br/>';
echo 'Put this variable in the mail content editor: <strong>$regurl$</strong><br>(Link to confirmation page will appear in the e-mail<br>It will be the same page where your registration shortcode is inserted)';
echo '<br><a href="https://www.contest-gallery.com/documentation/#cgDisplayConfirmationURL" target="_blank" class="cg-documentation-link">Documentation: How to make the link clickable in e-mail</a>';
echo "</div>";


// TinyMCE Editor
echo "<div class='cg-small-textarea-container $cgProFalseContainer'>";
echo "<p><br>Mail content: $cgProFalseText</p>";
//wp_editor( $TextEmailConfirmation, 'TextEmailConfirmation',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='TextEmailConfirmation'  name='TextEmailConfirmation'>$TextEmailConfirmation</textarea>";

echo "</div>";

// Speichern Feld
echo "<div>";
echo "<br/>";
echo '</div>';

echo "</div>";
echo <<<HEREDOC
            <h4 id="view7" class="cg_view_header">Login options</h4>
	<div class="cg_view cgLoginOptions cgViewHelper7">
HEREDOC;

echo "<table style='background-color:white;' width='884px;'>";

echo "<tr>";
echo "<td>";
echo '<p>Forward to another page after login:</p>';
echo "</td>";
echo "<td>";
echo "<input id='ForwardAfterLoginUrlCheck' type='checkbox' class='$cgProFalse' name='ForwardAfterLoginUrlCheck' $ForwardAfterLoginUrlCheck > $cgProFalseText";
echo "</td>";
echo "</tr>";
echo "<tr>";

echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p class="cg_margin-top-0">Forward to URL:</p>';
echo '<input id="ForwardAfterLoginUrl" class="cg-long-input '.$cgProFalse.'" placeholder="'.get_site_url().'" type="text" name="ForwardAfterLoginUrl" maxlength="999" value="'.$ForwardAfterLoginUrl.'"/> '.$cgProFalseText.'';
echo "</td>";

echo "</tr>";

echo "<tr><td style='padding-left:20px;width:300px;padding-right:65px;' colspan='2'>";
echo '<br>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Confirmation text on same site after login:</p>';
echo "</td>";
echo "<td>";
echo "<input id='ForwardAfterLoginTextCheck' type='checkbox' class='$cgProFalse' name='ForwardAfterLoginTextCheck' $ForwardAfterLoginTextCheck > $cgProFalseText";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td class='cg-small-textarea-container $cgProFalseContainer' colspan='2'>";
echo '<p class="cg_margin-top-0">Confirmation Text after login: '.$cgProFalseText.'</p>';
//wp_editor( $ForwardAfterLoginText, 'ForwardAfterLoginText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='ForwardAfterLoginText'  name='ForwardAfterLoginText'>$ForwardAfterLoginText</textarea>";

echo "</td>";
echo "</tr>";



echo "</table>";

echo "</div>";


echo <<<HEREDOC
            <h4 id="view8" class="cg_view_header">E-mail confirmation e-mail</h4>
	<div class='cg_view cgEmailConfirmationEmail cgViewHelper8'>
HEREDOC;


if(strpos($mailExceptions,'E-mail confirmation e-mail') !== false){
    echo "<div style=\"width:330px;margin: 0 auto 18px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_warning\" type=\"button\" value=\"There were mail exceptions for this mailing type\" style=\"width:330px;\"></a>
</div>";
}else{
    echo "<div style=\"width:280px;margin: 0 auto 18px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_success\" type=\"button\" value=\"No mail exceptions for this mailing type\" style=\"width:280px;\"></a>
</div>";
}

echo "<div>";
//echo '<input type="text" hidden name="id" value="' . @$id . '" method="post" >';
echo '<h2>Create e-mail field in "Edit upload form" to send this confirmation e-mail after an upload.
After an e-mail address is confirmed this e-mail will not be send anymore.
       </h2>';
echo "<hr/>";

echo "</div>";



echo "<table style='background-color:white;' width='884px;'>";

echo "<tr>";
echo "<td>";
echo '<p>Activate this confirmation e-mail:</p>';

echo "</td>";
echo "<td>";
echo '<input type="checkbox" class="'.$cgProFalse.'" name="mConfirmSendConfirm" id="mConfirmSendConfirm" value="1" ' . $mConfirmSendConfirm  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<tr>";
echo "<td colspan='2' style='position:relative;padding-bottom: 20px;'>";
echo '<span class="cg_mail_note" style="position: absolute;top: -15px;"><span class="cg_color_red">NOTE:</span> relating testing - e-mail where is send to should not contain '.$cgYourDomainName.'.<br>Many servers can not send to own domain.</span>';

echo "</td>";
echo "</tr>";
echo "<tr>";
echo "</table>";


echo "<div>";
echo "<p><strong>Use this shortcode on the confirmation page</strong>: <br><span class='cg_shortcode_parent'><span class='cg_shortcode_copy cg_shortcode_copy_mail_confirm cg_tooltip'></span><span class='cg_shortcode_copy_text'>[cg_mail_confirm id=\"$GalleryID\"]</span></span></p>";
echo "</div>";

// Absender Feld
echo "<div>";
echo 'Header (like your company name or something like that, not an e-mail):<br/>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="mConfirmAdmin" id="mConfirmAdmin" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->Admin).'"  maxlength="1000" > '.$cgProFalseText.'<br/>';
echo "</div>";

// Reply Feld
echo "<div>";
echo "<br/>";
echo 'Reply mail (address From):<br/>'.$replyMailNote;
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="mConfirmReply" id="mConfirmReply" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->Reply).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// CC Feld
echo "<div>";
echo "<br/>";
echo 'Cc mail:<br/><b>(Should not be the same as "Reply mail")</b><br/>';
echo '<small>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com)</small><br>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="mConfirmCC" id="mConfirmCC" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->CC).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// BCC Feld
echo "<div>";
echo "<br/>";
echo 'Bcc mail:<br/><b>(Should not be the same as "Reply mail")</b><br/>';
echo '<small>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com)</small><br>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="mConfirmBCC" id="mConfirmBCC" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->BCC).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";

// Header Feld
echo "<div>";
echo "<br/>";
echo "<div id='answerUrl' style='position:absolute;margin-left:55px;width:200px;background-color:white;border:1px solid;padding:5px;display:none;'>Fill in this field the url of the ";
echo "site where you inserted the short code of this gallery.</div>";
echo 'Subject:<br/>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" name="mConfirmHeader" id="mConfirmHeader" value="'.contest_gal1ery_no_convert($selectSQLmailConfirmation->Header).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// URL Feld
echo "<div>";
echo "<br/>";
echo "<div id='answerLink' style='position:absolute;margin-left:315px;width:440px;background-color:white;border:1px solid;padding:5px;display:none;'>";
echo "You have to fill the url in the field abovve where you inserted the shortcode of this gallery. Then you have to put this variable in the editor. If user has an e-mail he will and inform user option is activated";
echo "then user will receive the url of their image which have been activated. Test it.</div>";
echo '<div id="questionUrl" style="display:inline;">URL to confirmation page: URL of same page where the shortcode [cg_mail_confirm id="'.$GalleryID.'"] is inserted</div><br/>';
echo '<input type="text" class="cg-long-input '.$cgProFalse.'" id="mConfirmURL" name="mConfirmURL" placeholder="'.get_site_url().'" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->URL).'"  maxlength="1000" > '.$cgProFalseText.'<br/>';
//echo $inputUrlLink;
echo 'Put this variable in the mail content editor: <strong>$url$</strong><br>(Link to confirmation page will appear in the e-mail)';
echo '<br><a href="https://www.contest-gallery.com/documentation/#cgDisplayConfirmationURL" target="_blank" class="cg-documentation-link">Documentation: How to make the link clickable in e-mail</a>';
echo "</div>";
echo "<div>";
echo "</div>";

// TinyMCE Editor
echo "<div class='cg-small-textarea-container $cgProFalseContainer'>";

echo "<p><br>Mail content: $cgProFalseText</p>";
//wp_editor(contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->Content), 'mConfirmContent',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='mConfirmContent'  name='mConfirmContent'>".contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->Content)."</textarea>";


echo "</div>";

echo "<div class='cg-small-textarea-container $cgProFalseContainer'>";
echo '<p><br>Text after e-mail confirmation: '.$cgProFalseText.'</p>';
//wp_editor(contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->ConfirmationText), 'mConfirmConfirmationText',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='mConfirmConfirmationText'  name='mConfirmConfirmationText'>".contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLmailConfirmation->ConfirmationText)."</textarea>";

echo "</div>";

// Speichern Feld
echo "<div>";
echo "<br/>";
echo '</div>';

echo "</div>";


echo <<<HEREDOC
            <h4 id="view9" class="cg_view_header">Image activation e-mail</h4>
	<div class="cg_view  cgViewHelper9">
HEREDOC;

if(strpos($mailExceptions,'Image activation e-mail frontend') !== false){
    echo "<div style=\"width:330px;margin: 0 auto 18px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_warning\" type=\"button\" value=\"There were mail exceptions for this mailing type\" style=\"width:330px;\"></a>
</div>";
}else{
    echo "<div style=\"width:280px;margin: 0 auto 18px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_success\" type=\"button\" value=\"No mail exceptions for this mailing type\" style=\"width:280px;\"></a>
</div>";
}

echo "<div>";

// For future development

//echo '<input type="text" hidden name="id" value="' . @$id . '" method="post" >';
echo '<h2>Create e-mail field in "Edit upload form" to inform users when activating their image.</h2>';
echo "<hr/>";

echo "</div>";

echo "<table>";
echo "<tr>";
echo "<td>";
echo '<p>Send this activation e-mail<br> when activating users images:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="InformUsers" class="'.$cgProFalse.'" id="InformUsers" value="1" ' . $checkInform  . '> '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td colspan='2' style='position:relative;padding-bottom:20px;'>";
echo '<span class="cg_mail_note" style="position: absolute;top: -15px;"><span class="cg_color_red">NOTE:</span> relating testing - e-mail where is send to should not contain '.$cgYourDomainName.'.<br>Many servers can not send to own domain.</span>';
echo '<br>';
echo "</td>";
echo "</tr>";
echo "<tr>";

echo "</table>";

// Absender Feld
echo "<div>";
echo 'Header (like your company name or something like that, not an e-mail):<br/>';
echo '<input type="text" name="from_user_mail" id="from_user_mail" class="cg-long-input '.$cgProFalse.'" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemail->Admin).'"  maxlength="1000" > '.$cgProFalseText.'<br/>';
echo "</div>";

// Reply Feld
echo "<div>";
echo "<br/>";
echo 'Reply mail (address From):<br/>'.$replyMailNote;
echo '<input type="text" name="reply_user_mail" id="reply_user_mail" class="cg-long-input '.$cgProFalse.'" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemail->Reply).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";

// CC Feld
echo "<div>";
echo "<br/>";
echo 'Cc mail:<br/><b>(Should not be the same as "Reply mail")</b><br/>';
echo '<small>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com)</small><br>';
echo '<input type="text" name="cc_user_mail" id="cc_user_mail" class="cg-long-input '.$cgProFalse.'" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemail->CC).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// BCC Feld
echo "<div>";
echo "<br/>";
echo 'Bcc mail:<br/><b>(Should not be the same as "Reply mail")</b><br/>';
echo '<small>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com)</small><br>';
echo '<input type="text" name="bcc_user_mail" id="bcc_user_mail" class="cg-long-input '.$cgProFalse.'" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemail->BCC).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";

// Header Feld
echo "<div>";
echo "<br/>";
echo "<div id='answerUrl' style='position:absolute;margin-left:55px;width:200px;background-color:white;border:1px solid;padding:5px;display:none;'>Fill in this field the url of the ";
echo "site where you inserted the short code of this gallery.</div>";
echo 'Subject:<br/>';
echo '<input type="text" name="header_user_mail" id="header_user_mail" class="cg-long-input '.$cgProFalse.'"  value="'.contest_gal1ery_no_convert($selectSQLemail->Header).'"  maxlength="1000"> '.$cgProFalseText.'<br/>';
echo "</div>";


// URL Feld
echo "<div>";
echo "<br/>";
echo "<div id='answerLink' style='position:absolute;margin-left:315px;width:440px;background-color:white;border:1px solid;padding:5px;display:none;'>";
echo "You have to fill the url in the field abovve where you inserted the shortcode of this gallery. Then you have to put this variable in the editor. If user has an e-mail he will and inform user option is activated";
echo "then user will receive the url of their image which have been activated. Test it.</div>";
echo '<div id="questionUrl" style="display:inline;">URL: (URL of same page where shortcode [cg_gallery id="'.$GalleryID.'"] of this gallery is inserted)</div><br/>';
echo '<input type="text" name="url_user_mail" id="url_user_mail" class="cg-long-input '.$cgProFalse.'" placeholder="'.get_site_url().'" value="'.contest_gal1ery_convert_for_html_output_without_nl2br($selectSQLemail->URL).'"  maxlength="1000" > '.$cgProFalseText.'<br/>';
//echo $inputUrlLink;
echo 'Put this variable in the mail content editor: <strong>$url$</strong><br>(Link to users image in confirmation mail will appear when the image is activated)';
echo '<br><a href="https://www.contest-gallery.com/documentation/#cgDisplayConfirmationURL" target="_blank" class="cg-documentation-link">Documentation: How to make the link clickable in e-mail</a>';
echo "</div>";

// TinyMCE Editor
echo "<div class='cg-small-textarea-container $cgProFalseContainer'>";

echo "<p><br>Mail content: $cgProFalseText</p>";
//wp_editor( $contentUserMail, 'cgEmailImageActivating',  $settingsHTMLarea);
echo "<textarea class='cg-wp-editor-template' id='cgEmailImageActivating'  name='cgEmailImageActivating'>$contentUserMail</textarea>";

echo "</div>";

// Speichern Feld
echo "<div>";
echo "<br/>";
echo '</div>';

echo "</div>";

echo <<<HEREDOC

            <h4 id="view10" class="cg_view_header">Translations</h4>
            <div class="cg_view cgTranslationOptions cgViewHelper10">
HEREDOC;

echo "<div>";
//echo '<input type="text" hidden name="id" value="' . @$id . '" method="post" >';
echo '<h2 style="text-align:center;">Translations here will replace language files translations.
       </h2>';
echo "<hr/>";

echo "</div>";

echo "<table id='cgTranslationOptionsTable'>";
echo "<tr>";

echo '<td colspan="2" class="translation-options-header"><p><b><u>Gallery/Upload</u></b></p></td>';

echo "</tr>";


echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p>'.$language_ThePhotoContestHasNotStartedYet.'</p>';
echo '<input type="text" class="cg-long-input" name="translations['.$l_ThePhotoContestHasNotStartedYet.']" maxlength="100" value="'.$translations[$l_ThePhotoContestHasNotStartedYet].'">';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p>'.$language_ThePhotoContestIsOver.'</p>';
echo '<input type="text" class="cg-long-input" name="translations['.$l_ThePhotoContestIsOver.']" maxlength="100" value="'.$translations[$l_ThePhotoContestIsOver].'">';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p>'.$language_Yes.'</p>';
echo '<input type="text" class="cg-long-input" name="translations['.$l_Yes.']" maxlength="100" value="'.$translations[$l_Yes].'">';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td class='cg-small-textarea-container' colspan='2'>";
echo '<p>'.$language_No.'</p>';
echo '<input type="text" class="cg-long-input" name="translations['.$l_No.']" maxlength="100" value="'.$translations[$l_No].'">';
echo "</td>";
echo "</tr>";


echo "<tr>";

echo '<td colspan="2" class="translation-options-header"><p><b><u>Gallery</u></b></p></td>';

echo "</tr>";

include('translations-html/translations-html-gallery.php');

echo "<tr>";

echo '<td colspan="2" class="translation-options-header"><p><b><u>User Gallery</u></b></p></td>';

echo "</tr>";

include('translations-html/translations-html-gallery-user.php');

echo "<tr>";

echo '<td colspan="2" class="translation-options-header"><p><b><u>Comment area</u></b></p></td>';

echo "</tr>";

echo "<tr>";

include('translations-html/translations-html-comment-area.php');

echo "<tr>";

echo '<td colspan="2" class="translation-options-header"><p><b><u>Upload/Registry form</u></b></p></td>';

echo "</tr>";

include('translations-html/translations-html-upload-registry.php');

echo "<tr>";

echo '<td colspan="2" class="translation-options-header"><p><b><u>Login form</u></b></p></td>';

echo "</tr>";

include('translations-html/translations-html-login.php');

echo "</table>";
echo <<<HEREDOC
            </div>
            
HEREDOC;

echo <<<HEREDOC
            <h4 id="view11" class="cg_view_header">Icons</h4>
	<div class="cg_view  cgViewHelper11">
HEREDOC;


echo "<div>";
//echo '<input type="text" hidden name="id" value="' . @$id . '" method="post" >';
echo '<h2 style="text-align:center;">Generally all frontend icons are base64 encoded and placed via CSS.<br>Most important can be changed here.<br>Others can be changed via CSS.<br>CSS support service will be not provided.
       </h2>';
echo "<hr/>";

echo "</div>";

echo "<br>";
echo <<<HEREDOC
<div style="
    text-align: center;
    margin-bottom: 10px;
    margin-top: 0;
    font-size: 14px;
    line-height: 20px;
"><b>NOTE:</b> Maximum 64px width and height and less then 10kb</div>

HEREDOC;

include(__DIR__.'/views-content/view-icons.php');


// Speichern Feld
echo "<div>";
echo "<br/>";
echo '</div>';

echo "</div>";


echo <<<HEREDOC

<input type="hidden" name="changeSize" value="true" />
<p style="padding-left: 758px;margin-bottom: 0;margin-top: 20px;" id="cg_save_all_options" class="cg_hidden"><input  class="cg_backend_button_gallery_action" type="submit" value="Save all options" id="cgSaveOptionsButton" /></p>

 </div>
 

            </div>
HEREDOC;



echo "</form>";



?>