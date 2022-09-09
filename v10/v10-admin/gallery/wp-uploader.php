<?php

$cgProVersion = contest_gal1ery_key_check();
if(!$cgProVersion){
    $cgProFalse = 'cg-pro-false';
}else{
    $cgProFalse = '';
}

$cg_wp_upload_ids = $_REQUEST['action1'];
$galeryID = $_REQUEST['action2'];

$table_posts = $wpdb->prefix."posts";
$tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";
$tablename_pro_options = $wpdb->prefix . "contest_gal1ery_pro_options";

$selectSQL1 = $wpdb->get_row( "SELECT * FROM $tablenameOptions WHERE id = '$galeryID'" );
$cgVersion = $selectSQL1->Version;
$tablename = $wpdb->prefix . "contest_gal1ery";


$proOptions = $wpdb->get_row( "SELECT * FROM $tablename_pro_options WHERE GalleryID = '$galeryID'" );
$DataShare = ($proOptions->FbLikeNoShare==1) ? 'false' : 'true';
$DataClass = ($proOptions->FbLikeOnlyShare==1) ? 'fb-share-button' : 'fb-like';
$DataLayout = ($proOptions->FbLikeOnlyShare==1) ? 'button' : 'button_count';

//var_dump("asdfsad");die;

foreach($cg_wp_upload_ids as $key => $value){
	
	
$wp_image_info = $wpdb->get_row("SELECT * FROM $table_posts WHERE ID = '$value'");
$image_url = $wp_image_info->guid;
$post_title = $wp_image_info->post_title;
$post_type = $wp_image_info->post_mime_type;
$wp_image_id = $wp_image_info->ID;

// simply the fastest processing way, to check the string end, instead do some database request again
$fullFilePathEnd = '';
if(!empty($image_url)){
    $fullFilePathExploded = explode('.',$image_url);
    $fullFilePathEnd = end($fullFilePathExploded);
}


// Notwendig: wird in convert-several-pics so verabeitet. Darf keine Sonderzeichen enthalten!
$search = array(" ", "!", '"', "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "/", ":", ";", "=", "?", "@", "[","]","‘");
$post_title = str_replace($search,"_",$post_title);
    //var_dump($post_title); die;
    $NamePic = $post_title;

$doNotProcess=0;
$isAlternativeFile=false;
/*

    $file["type"]!='application/pdf' && $file["type"] != 'application/x-zip-compressed' &&
    $file["type"]!='text/plain' && $file["type"] != 'application/msword' &&
    $file["type"]!='application/vnd.openxmlformats-officedocument.wordprocessingml.document' && $file["type"] != 'application/vnd.ms-excel' &&
    $file["type"]!='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' && $file["type"] != 'text/csv'

    */

if($post_type=="image/jpeg"){$post_type="jpg";}
else if($post_type=="image/jpg"){$post_type="jpg";}
else if($post_type=="image/png"){$post_type="png";}
else if($post_type=="image/gif"){$post_type="gif";}
//else if($post_type=="image/vnd.microsoft.icon"){$post_type="ico";}
//else if($post_type=="image/x-icon"){$post_type="ico";}
else if($post_type=="application/pdf" && !$cgProFalse){$post_type="pdf";$isAlternativeFile=true;}
else if($post_type=="application/zip" && !$cgProFalse){$post_type="zip";$isAlternativeFile=true;}
else if($post_type=="text/plain"){$post_type="txt";$isAlternativeFile=true;}
else if($post_type=="application/msword"){$post_type="doc";$isAlternativeFile=true;}
else if($post_type=="application/vnd.openxmlformats-officedocument.wordprocessingml.document"){$post_type="docx";$isAlternativeFile=true;}
else if($post_type=="application/vnd.ms-excel"){$post_type="xls";$isAlternativeFile=true;}
else if($post_type=="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"){$post_type="xlsx";$isAlternativeFile=true;}
else if($post_type=="text/csv"){$post_type="csv";$isAlternativeFile=true;}
else if($post_type=="audio/mpeg" && $fullFilePathEnd=='mp3' && !$cgProFalse){$post_type="mp3";$isAlternativeFile=true;}
else if($post_type=="audio/wav" && !$cgProFalse){$post_type="wav";$isAlternativeFile=true;}
else if($post_type=="audio/mpeg" && $fullFilePathEnd=='m4a'){$post_type="m4a";$isAlternativeFile=true;}
else if($post_type=="audio/ogg"){$post_type="ogg";$isAlternativeFile=true;}
else if($post_type=="video/mp4" && !$cgProFalse){$post_type="mp4";$isAlternativeFile=true;}
else if($post_type=="video/quicktime" && !$cgProFalse){$post_type="mov";$isAlternativeFile=true;}
else if($post_type=="video/webm"){$post_type="webm";$isAlternativeFile=true;}
else if($post_type=="application/vnd.ms-powerpoint" && $fullFilePathEnd=='ppt'){$post_type="ppt";$isAlternativeFile=true;}// no pps allowed! because ppsx are not alloed generally in media library upload
else if($post_type=="application/vnd.openxmlformats-officedocument.presentationml.presentation"){$post_type="pptx";$isAlternativeFile=true;}
//else if($post_type=="video/x-ms-wmv" && !$cgProFalse){$post_type="wmv";$isAlternativeFile=true;}
//else if($post_type=="video/avi" && !$cgProFalse){$post_type="avi";$isAlternativeFile=true;}
else{
	$doNotProcess=1;
}
//echo "post_type $post_type<br>";
$uploads = wp_upload_dir();

//$check = explode($uploads['baseurl'],$image_url);

//echo $uploads['basedir'].$check[1].$post_title.".".$post_type;

// = $uploads['basedir'].$check[1];

    $uploads['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-comments';
    if(!is_dir($uploads['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-comments')){
        mkdir($uploads['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-comments',0755,true);
    }
//echo "post_type $filename<br>";

   // var_dump($filename); die;

  //  var_dump($NamePic); die;


if($doNotProcess!=1){

	$unix = time();
	$unixadd = $unix+2;

    $current_width = 0;
    $current_height = 0;

    if(cg_is_is_image($post_type)){
  //  list($current_width, $current_height) = getimagesize($filename);
    $imageInfoArray = wp_get_attachment_image_src($wp_image_id,'full');

    $current_width = $imageInfoArray[1];
    $current_height = $imageInfoArray[2];

    // in case of buggy image, can happen for some ico files, then get thumbnail sizes for width
    if($current_width=='0' || $current_width=='1' || $current_height=='0' || $current_height=='1'){
        $imageInfoArray = wp_get_attachment_image_src($wp_image_id,'thumbnail');
        $current_width = $imageInfoArray[1];
        $current_height = $imageInfoArray[2];
    }
    }

	$WpUserId = get_current_user_id();

    $userIP = cg_get_user_ip();

    $Version = cg_get_version_for_scripts();
    $uploadFolder = wp_upload_dir();

    $dirHTML = $uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/'.$unixadd."_".$NamePic."413.html";

    // can only happen if images with same name was added in same time!!!!
    if(file_exists($dirHTML)){
        $NamePic = $NamePic.'-copy';
    }

    // added since version 18.0.0
    if(cg_is_alternative_file_type_video($post_type)){
        $fileData = wp_get_attachment_metadata($wp_image_id);
        $current_height = (!empty($fileData['height'])) ? $fileData['height'] : 0;
        $current_width = (!empty($fileData['width'])) ? $fileData['width'] : 0;
    }

        // updating string after all the 0 at the end does not work. That is why version is not inserted there
    // default 0 to countr1-5 was added lately on 15.05.2020
    $wpdb->query( $wpdb->prepare(
		"
			INSERT INTO $tablename
			( id, rowid, Timestamp, NamePic,
			ImgType, CountC, CountR, Rating,
			GalleryID, Active, Informed, WpUpload,Width,Height,WpUserId,IP,
			CountR1,CountR2,CountR3,CountR4,CountR5)
			VALUES ( %s,%s,%d,%s,
			%s,%d,%s,%s,
			%d,%s,%s,%s,%s,%s,%s,%s,
			%d,%d,%d,%d,%d
			 )
		", 
			'','',$unixadd,$NamePic,
			$post_type,0,'','',
			$galeryID,'','',$wp_image_id,$current_width,$current_height,$WpUserId,$userIP,
            0,0,0,0,0
	 ) );

    $cgTableData = $wpdb->get_row("SELECT * FROM $tablename WHERE Timestamp='$unixadd' AND NamePic='$NamePic'");
	$nextId = $cgTableData->id;

    cg_create_exif_data_and_add_to_database($nextId,$wp_image_id);

    //echo "nextId $nextId<br>";

    // updating string after all the 0 at the end does not work at the top insert query. That is why version have to be inserted here
    $wpdb->update(
		"$tablename",
		array('rowid' => $nextId,'Version' => $Version),
		array('id' => $nextId), 
		array('%d','%s'),
		array('%d')
	);

    if(!$isAlternativeFile && intval($selectSQL1->Version)<17){
    cg_create_fb_html($cgTableData,$galeryID,$DataShare,$DataClass,$DataLayout);
    }

    if(file_exists($uploadFolder['basedir'] . '/contest-gallery/cg-copying-gallery.txt')){
        unlink($uploadFolder['basedir'] . '/contest-gallery/cg-copying-gallery.txt');
    };

    if(!is_dir($uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/frontend-added-or-removed-images')){
        mkdir($uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/frontend-added-or-removed-images',0755,true);
    }

    // simply create empty file for later check
    $jsonFile = $uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/frontend-added-or-removed-images/'.$galeryID.'.txt';
    $fp = fopen($jsonFile, 'w');
    fwrite($fp, '');
    fclose($fp);

}
else{
	echo "One of your selected file types is unsupported.";
}
	
}


