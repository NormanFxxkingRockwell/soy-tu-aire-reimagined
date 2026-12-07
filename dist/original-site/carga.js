var hasRightVersion = DetectFlashVer(requiredMajorVersion, requiredMinorVersion, requiredRevision);

// Parámetros embed
var ELFLASH = "labuat.swf?vrs=200903021239"
var anchura = "100%"
var altura = "100%"
var color="#FFFFFF"
var nombre = "flash"

// Página noflash
var NOFLASH = "noflash.html"

if(hasRightVersion) {

	// Esto recoge todos los parámetros de la URL para mandarlos al flash
	var d = location.href.indexOf("?")
  if(d>1) var r = location.href.substring(d+1)
  else r = ""

	// Si tenemos flash, escribimos el embed
	document.writeln('		<table width=100% height=100% cellpadding=0 cellspacing=0 border=0>')
	document.writeln('			<tr><td valign=middle align=center height=100%>')
	document.write('<object id="contingut" classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://fpdownload.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=8,0,0,0" width="'+anchura+'" height="'+altura+'" id="" align="middle">')
	document.write('<param name="allowScriptAccess" value="sameDomain" />')
	document.write('<param name=bgcolor VALUE=' + color + '>')
	document.write('<param name="movie" value="'+ELFLASH+'" />')
	document.write('<param name="FlashVars" value="'+( ((r=="")?(""):(r)) )+'" />')
	document.write('<param name="loop" value="true" />')
	document.write('<param name="allowFullScreen" value="true" />	')
	document.write('<param name="menu" value="false" />')
	document.write('<param name="quality" value="high" />')
	document.write('<param name="scale" value="noscale" />')
	document.write('<embed id="econtingut" bgcolor="'+color+'" allowFullScreen="true" src="'+ELFLASH+'" FlashVars="'+( ((r=="")?(""):(r)) )+'" loop="true" menu="false" quality="high" scale="noscale" width="'+anchura+'" height="'+altura+'" allowScriptAccess="sameDomain" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer" />')
	document.write('</object>')
	document.writeln('				</td>')
	document.writeln('			</tr>')
	document.writeln('		</table>')

} else {
	
	location.href = NOFLASH
	
}

