import{$ as a,$n as c,A as O,At as nr,B as i,Bn as e,C as o,Ci as s,Ct as t,D as l,Dn as u,Dt as d,En as f,Et as p,F as m,Fn as h,Ft as g,G as _,Gn as v,H as y,Hn as b,I as x,In as S,J as C,Jn as w,Jr as T,K as E,Kn as D,L as n,Lt as k,M as A,Mn as j,Mt as M,N,Nn as ee,Nt as te,O as ne,Ot as re,P as ie,Pt as ae,Q as oe,Qn as se,R as ce,Rn as le,S as ue,Si as de,Sn as fe,St as pe,T as me,Tn as he,Tt as ge,Un as _e,Ut as et,V as tt,Vn as nt,Wn as rt,Wt as it,X as at,Xn as ot,Y as st,Zn as ct,Zr as lt,_i as ut,_r as dt,_t as ft,ar as pt,at as mt,b as ht,bi as gt,bn as _t,bt as en,ci as P,cr as tn,dr as nn,dt as rn,er as an,fr as F,ft as on,gi as sn,gr as cn,gt as ln,hi as I,hr,ht as dn,ir,it as pn,j as mn,jt as hn,k as gn,kt as _n,lr,lt as tr,mr as r,mt as rr,nr as fn,nt as ar,oi as or,or as sr,ot as cr,pr,pt as ur,q as dr,ri as fr,rr as er,si as mr,sr as un,st as gr,tr as L,tt as R,ur as _r,ut as ei,vi as ti,vt as ni,wn as ri,wt as ii,x as ai,xi as oi,xn as si,xt as ci,y as li,yi as ui,yt as di,z as fi,zn as pi,zt as mi}from"./index-CjlCEt3x.js";function hi(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gi(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _i={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ea=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new m(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ai(5,5,5),i=new h({name:`CubemapFromEquirect`,uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new di(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=rn),new N(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ta=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new N(1,10,null),this._boxMesh=new di(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=aa(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ia(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=aa(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ia(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function na(e,t,n){return new ea(e,{minFilter:on,generateMipmaps:t,type:ar,colorSpace:rr,depthBuffer:n})}function ra(e,t,n){return new h({name:e,uniforms:t,vertexShader:_i.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ia(e){return ra(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function aa(e){return ra(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oa=256,sa=256,ca=512,la=class{constructor(e){this._cubeMapGenerator=new ta(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_r(6/i),16),oa),o=Math.min(2*a,sa),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=na(a,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ra(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_r(n),sa),ca);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=na(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},z={common:{diffuse:{value:new O(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new an(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new O(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new O(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new O(0xffffff)},opacity:{value:1},center:{value:new an(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},ua={basic:{uniforms:r([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:_i.meshbasic_vert,fragmentShader:_i.meshbasic_frag},lambert:{uniforms:r([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new O(0)},envMapIntensity:{value:1}}]),vertexShader:_i.meshlambert_vert,fragmentShader:_i.meshlambert_frag},phong:{uniforms:r([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new O(0)},specular:{value:new O(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_i.meshphong_vert,fragmentShader:_i.meshphong_frag},standard:{uniforms:r([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new O(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_i.meshphysical_vert,fragmentShader:_i.meshphysical_frag},toon:{uniforms:r([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new O(0)}}]),vertexShader:_i.meshtoon_vert,fragmentShader:_i.meshtoon_frag},matcap:{uniforms:r([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:_i.meshmatcap_vert,fragmentShader:_i.meshmatcap_frag},points:{uniforms:r([z.points,z.fog]),vertexShader:_i.points_vert,fragmentShader:_i.points_frag},dashed:{uniforms:r([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_i.linedashed_vert,fragmentShader:_i.linedashed_frag},depth:{uniforms:r([z.common,z.displacementmap]),vertexShader:_i.depth_vert,fragmentShader:_i.depth_frag},normal:{uniforms:r([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:_i.meshnormal_vert,fragmentShader:_i.meshnormal_frag},sprite:{uniforms:r([z.sprite,z.fog]),vertexShader:_i.sprite_vert,fragmentShader:_i.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_i.background_vert,fragmentShader:_i.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:_i.backgroundCube_vert,fragmentShader:_i.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_i.cube_vert,fragmentShader:_i.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_i.equirect_vert,fragmentShader:_i.equirect_frag},distance:{uniforms:r([z.common,z.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_i.distance_vert,fragmentShader:_i.distance_frag},shadow:{uniforms:r([z.lights,z.fog,{color:{value:new O(0)},opacity:{value:1}}]),vertexShader:_i.shadow_vert,fragmentShader:_i.shadow_frag}};ua.physical={uniforms:r([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new an(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new O(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new an},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new O(0)},specularColor:{value:new O(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new an},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:_i.meshphysical_vert,fragmentShader:_i.meshphysical_frag};var da={r:0,b:0,g:0},fa=new ni,pa=new ft;pa.set(-1,0,0,0,1,0,0,0,1);function ma(e,t,n,r,i,a){let o=new O(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function _(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new la(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function v(t,r){t.getRGB(da,F(e)),n.buffers.color.setClear(da.r,da.g,da.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=_(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=_(n);i&&i.isCubeTexture?(l===void 0&&(l=new di(new ai(1,1,1),new h({name:`BackgroundCubeMaterial`,uniforms:sr(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fa.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pa),l.material.toneMapped=mn.getTransfer(i.colorSpace)!==ee,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new di(new g(2,2),new h({name:`BackgroundMaterial`,uniforms:sr(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mn.getTransfer(i.colorSpace)!==ee,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ha(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ga(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _a(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(cn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&cn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&cn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function eo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ae,s=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var to=256,no=3,ro=20,io=256,ao=16,oo=3,so=new L,co=new O,lo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ta(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=so}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(co));let h=new N(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(to,_r(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?to:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=na(e,!1,!1),n=Math.log2(e)-no;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=na(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ra(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${io}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ra(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ao}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ao);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-oo)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(io*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ra(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ro}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function uo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new lo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ea(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function po(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rt:_e)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ho(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:lr(`WebGLInfo: Unknown draw mode:`,r)}}}}function go(e,t,n){let r=new WeakMap,i=new fn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ce(h,p,m,u);g.type=at,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new an(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _o(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var es={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ts(e,t,n,r,i,a){let s=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new o;d.setAttribute(`position`,new st([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new st([0,2,0,0,2,0],2));let f=new fe({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new di(d,f),m=new hn(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=s.width,n=s.height;x.length>0&&c===null&&(c=new ir(t,n,{type:ar,depthBuffer:!1,stencilBuffer:!1}),l=new ir(t,n,{type:ar,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new y(t,n),a===!0&&(u.format=tt,u.type=w)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},mn.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=es[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(p,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var ns=new e,rs=new y(1,1),is=new ie(1),as=new ce,os=new n,ss=new m,cs=[],ls=[],us=new Float32Array(16),ds=new Float32Array(9),fs=new Float32Array(4);function ps(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cs[i];if(a===void 0&&(a=new Float32Array(i),cs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ms(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gs(e,t){let n=ls[t];n===void 0&&(n=new Int32Array(t),ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2fv(this.addr,t),hs(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ms(n,t))return;e.uniform3fv(this.addr,t),hs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4fv(this.addr,t),hs(n,t)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;fs.set(r),e.uniformMatrix2fv(this.addr,!1,fs),hs(n,r)}}function ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;ds.set(r),e.uniformMatrix3fv(this.addr,!1,ds),hs(n,r)}}function ac(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ms(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hs(n,t)}else{if(ms(n,r))return;us.set(r),e.uniformMatrix4fv(this.addr,!1,us),hs(n,r)}}function oc(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2iv(this.addr,t),hs(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3iv(this.addr,t),hs(n,t)}}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4iv(this.addr,t),hs(n,t)}}function uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ms(n,t))return;e.uniform2uiv(this.addr,t),hs(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ms(n,t))return;e.uniform3uiv(this.addr,t),hs(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ms(n,t))return;e.uniform4uiv(this.addr,t),hs(n,t)}}function mc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mc(rs):ns,n.setTexture2D(t||a,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||os,i)}function _c(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mc(is):ss,n.setTextureCube(t||a,i)}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||as,i)}function tl(e,t){e.uniform1fv(this.addr,t)}function nl(e,t){let n=ps(t,this.size,2);e.uniform2fv(this.addr,n)}function rl(e,t){let n=ps(t,this.size,3);e.uniform3fv(this.addr,n)}function il(e,t){let n=ps(t,this.size,4);e.uniform4fv(this.addr,n)}function al(e,t){let n=ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ol(e,t){let n=ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sl(e,t){let n=ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cl(e,t){e.uniform1iv(this.addr,t)}function ll(e,t){e.uniform2iv(this.addr,t)}function ul(e,t){e.uniform3iv(this.addr,t)}function dl(e,t){e.uniform4iv(this.addr,t)}function fl(e,t){e.uniform1uiv(this.addr,t)}function pl(e,t){e.uniform2uiv(this.addr,t)}function ml(e,t){e.uniform3uiv(this.addr,t)}function hl(e,t){e.uniform4uiv(this.addr,t)}function gl(e,t,n){let r=this.cache,i=t.length,a=gs(n,i),o;ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mc(rs):ns;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _l(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||os,a[e])}function eu(e,t,n){let r=this.cache,i=t.length,a=gs(n,i),o;ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mc(is):ss;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tu(e,t,n){let r=this.cache,i=t.length,a=gs(n,i);ms(r,a)||(e.uniform1iv(this.addr,a),hs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||as,a[e])}var nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _s;case 35664:return ec;case 35665:return tc;case 35666:return nc;case 35674:return rc;case 35675:return ic;case 35676:return ac;case 5124:case 35670:return oc;case 35667:case 35671:return sc;case 35668:case 35672:return cc;case 35669:case 35673:return lc;case 5125:return uc;case 36294:return dc;case 36295:return fc;case 36296:return pc;case 35678:case 36198:case 36298:case 36306:case 35682:return hc;case 35679:case 36299:case 36307:return gc;case 35680:case 36300:case 36308:case 36293:return _c;case 36289:case 36303:case 36311:case 36292:return el}}(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return tl;case 35664:return nl;case 35665:return rl;case 35666:return il;case 35674:return al;case 35675:return ol;case 35676:return sl;case 5124:case 35670:return cl;case 35667:case 35671:return ll;case 35668:case 35672:return ul;case 35669:case 35673:return dl;case 5125:return fl;case 36294:return pl;case 36295:return ml;case 36296:return hl;case 35678:case 36198:case 36298:case 36306:case 35682:return gl;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return eu;case 36289:case 36303:case 36311:case 36292:return tu}}(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function ou(e,t){e.seq.push(t),e.map[t.id]=t}function su(e,t,n){let r=e.name,i=r.length;for(au.lastIndex=0;;){let a=au.exec(r),o=au.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ou(n,l===void 0?new nu(s,e,t):new ru(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new iu(s),ou(n,e)),n=e}}}var cu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);su(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var uu=37297,du=0,fu=new ft;function pu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var mu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hu=new L;function gu(e){return e!==``}function _u(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ed(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var td=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(e){return e.replace(td,rd)}function rd(e,t){let n=_i[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return nd(n)}var id=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(e){return e.replace(id,od)}function od(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function sd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var cd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ld={302:`ENVMAP_MODE_REFRACTION`},ud={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function dd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return cd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ld[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ud[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gu).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`)).length>0&&(g+=`
`)):(h=[sd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gu).join(`
`),g=[sd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_i.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=mu[t];return n===void 0?(cn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_i.colorspace_pars_fragment,function(e,t){let n=function(e){mn._getMatrix(fu,mn.workingColorSpace,e);let t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case dn:return[t,`LinearTransferOETF`];case ee:return[t,`sRGBTransferOETF`];default:return cn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(hu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hu.x.toFixed(4)}, ${hu.y.toFixed(4)}, ${hu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gu).join(`
`)),o=nd(o),o=_u(o,n),o=ed(o,n),s=nd(s),s=_u(s,n),s=ed(s,n),o=ad(o),s=ad(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=lu(i,i.VERTEX_SHADER,v),x=lu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pu(i,b,`vertex`),n=pu(i,x,`fragment`);lr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):cn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new cu(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,uu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=du++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var fd=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new md(e),t.set(e,n)),n}},md=class{constructor(e){this.id=fd++,this.code=e,this.usedTimes=0}};function hd(e,t,n,r,i,a){let o=new ei,s=new pd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&cn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ua[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,et=i.iridescence>0,tt=i.sheen>0,nt=i.transmission>0,rt=pe&&!!i.anisotropyMap,it=me&&!!i.clearcoatMap,at=me&&!!i.clearcoatNormalMap,ot=me&&!!i.clearcoatRoughnessMap,st=he&&!!i.diffuseRoughnessMap,ct=et&&!!i.iridescenceMap,lt=et&&!!i.iridescenceThicknessMap,ut=tt&&!!i.sheenColorMap,dt=tt&&!!i.sheenRoughnessMap,ft=!!i.specularMap,pt=!!i.specularColorMap,mt=!!i.specularIntensityMap,ht=nt&&!!i.transmissionMap,gt=nt&&!!i.thicknessMap,_t=!!i.gradientMap,en=!!i.alphaMap,P=i.alphaTest>0,tn=!!i.alphaHash,nn=!!i.extensions,rn=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rn=e.toneMapping);let an=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?an.length-1:null,envMapSize:ie?an[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:rt,clearcoat:me,clearcoatMap:it,clearcoatNormalMap:at,clearcoatRoughnessMap:ot,diffuseRoughness:he,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:et,iridescenceMap:ct,iridescenceThicknessMap:lt,sheen:tt,sheenColorMap:ut,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:pt,specularIntensityMap:mt,transmission:nt,transmissionMap:ht,thicknessMap:gt,gradientMap:_t,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:en,alphaTest:P,alphaHash:tn,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:rt&&p(i.anisotropyMap.channel),clearcoatMapUv:it&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(i.sheenRoughnessMap.channel),specularMapUv:ft&&p(i.specularMap.channel),specularColorMapUv:pt&&p(i.specularColorMap.channel),specularIntensityMapUv:mt&&p(i.specularIntensityMap.channel),transmissionMapUv:ht&&p(i.transmissionMap.channel),thicknessMapUv:gt&&p(i.thicknessMap.channel),alphaMapUv:en&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||en),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rn,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&mn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&mn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nn&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ua[t];n=v.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new dd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function gd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _d(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ef(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tf(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_d),r.length>1&&r.sort(t||ef),i.length>1&&i.sort(t||ef)}}}function nf(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new tf,e.set(t,[i])):n>=r.length?(i=new tf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function rf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new O};break;case`SpotLight`:n={position:new L,direction:new L,color:new O,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new O,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new O,groundColor:new O};break;case`RectAreaLight`:n={color:new O,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var af=0;function of(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sf(e){let t=new rf,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new an};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new an,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new ni,o=new ni;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(of);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=af++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cf(e){let t=new sf(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lf(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cf(e),t.set(n,[a])):r>=i.length?(a=new cf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,df=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ff=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],pf=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],mf=new ni,hf=new L,gf=new L;function _f(e,t,n){let r=new oe,a=new an,s=new an,c=new fn,l=new ci,u=new pe,d={},f=n.maxTextureSize,m={0:1,1:0,2:2},g=new h({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new an},radius:{value:4}},vertexShader:uf,fragmentShader:df}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new o;v.setAttribute(`position`,new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new di(v,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,o){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(cn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){cn(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let g=d.getFrameExtents();a.multiply(g),s.copy(d.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/g.x),a.x=s.x*g.x,d.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/g.y),a.y=s.y*g.y,d.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||h===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){cn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ir(a.x,a.y,{format:_t,type:ar,minFilter:rn,magFilter:rn,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new y(a.x,a.y,at),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=i,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else u.isPointLight?(d.map=new ea(a.x),d.map.depthTexture=new ie(a.x,ot)):(d.map=new ir(a.x,a.y),d.map.depthTexture=new y(a.x,a.y,ot)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=i,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=rn,d.map.depthTexture.magFilter=rn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,o);let b=d.camera.layers.mask&0xfffffffe?d.camera.layers:o.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hf.setFromMatrixPosition(u.matrixWorld),e.position.copy(hf),gf.copy(e.position),gf.add(ff[t]),e.up.copy(pf[t]),e.lookAt(gf),e.updateMatrixWorld(),n.makeTranslation(-hf.x,-hf.y,-hf.z),mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}r=d.getFrustum(t),T(n,o,i,u,b,this.type)}d.isPointLightShadow!==!0&&this.type===3&&C(d,o),d.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,u,d)};function C(n,r){let i=t.update(b);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(a.x,a.y,{format:_t,type:ar}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,g,b,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,_,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ep(e,t){let n=new function(){let t=!1,n=new fn,r=null,i=new fn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=f[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new O(0,0,0),C=0,w=!1,T=null,E=null,D=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(ee)[1]),M=N>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new fn().fromArray(re),oe=new fn().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(ue(e.BLEND),m=!1);else if(m===!1&&(le(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:lr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:lr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:lr(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(de[n],de[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function me(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==D&&(M&&e.lineWidth(t),D=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+j-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){lr(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){lr(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){lr(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){lr(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){lr(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){lr(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){lr(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){lr(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){lr(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){lr(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,ne={},l={},a={},u=new WeakMap,d=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new O(0,0,0),C=0,w=!1,T=null,E=null,D=null,k=null,A=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function tp(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new an,u=new WeakMap,f=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):tn(`canvas`)}function b(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),cn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&cn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];cn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||cn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dn:mn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,cn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function k(e){j(e.target)}function A(e){M(e.target)}function j(e){e.removeEventListener(`dispose`,k),O(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&f.delete(e)}function M(t){t.removeEventListener(`dispose`,A),O(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)cn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)cn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mn.getPrimaries(mn.workingColorSpace),r=o.colorSpace===``?null:mn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=rt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=w(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=T(o.format===tt,o.type),C){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?cn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,y&&C){k.length>0&&O++;let t=it(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ie={[he]:e.REPEAT,[gn]:e.CLAMP_TO_EDGE,[ge]:e.MIRRORED_REPEAT},ae={[p]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[rn]:e.LINEAR,[ur]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=p,s=s!==1003&&s!==1006&&a.mipmaps.length>0?re:p),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mn.getPrimaries(mn.workingColorSpace),r=o.colorSpace===``?null:mn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=b(o.image,!1,i.maxTextureSize);r=rt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=w(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=d.__version===void 0||l===!0,C=u.dataReady,D=E(o,r);if(o.isDepthTexture)h=T(o.format===tt,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),C&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(C){if(o.layerUpdates.size>0){let r=nn(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else cn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?cn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),C){if(o.layerUpdates.size>0){let t=nn(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=it(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=it(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,et(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=et(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function et(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&cn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):lr(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&cn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&nt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):j(t))}g.clear(),f.clear()}}function np(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var rp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ip=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new h({vertexShader:rp,fragmentShader:ip,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new di(new g(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends E{constructor(e,t){super();let n=this,r=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ap,_={},v=t.getContextAttributes(),b=null,x=null,S=[],C=[],T=new an,E=null,O=null,k=new te;k.viewport=new fn;let A=new te;A.viewport=new fn;let j=[k,A],M=new li,N=null,ee=null;function ne(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}N=null,ee=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),p=null,f=null,d=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new pt,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new pt,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new pt,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&cn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&cn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;v.depth&&(s=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?tt:i,o=v.stencil?w:ot);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ir(f.textureWidth,f.textureHeight,{format:et,type:D,depthTexture:new y(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ir(p.framebufferWidth,p.framebufferHeight,{format:et,type:D,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(N!==M.near||ee!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ee=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let oe=null,se=new hi;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||o),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=j[n];o===void 0&&(o=new te,o.layers.enable(n),o.viewport=new fn,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new dr,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,l||o)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},sp=new ni,cp=new ft;cp.set(-1,0,0,0,1,0,0,0,1);function lp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,F(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function up(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?cn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):cn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fp=null,pp=class{constructor(e={}){let{canvas:t=un(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=D}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=o;let g=m,_=new Set([it,si,ri]),v=new Set([D,ot,c,w,ct,se]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,C=null,T=[],E=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,M=!1,N=null,ee=null,te=null,ne=null;this._outputColorSpace=j;let re=0,ie=0,ae=null,ce=-1,le=null,ue=new fn,de=new fn,fe=null,pe=new O(0),me=0,he=t.width,ge=t.height,_e=1,et=null,tt=null,nt=new fn(0,0,he,ge),rt=new fn(0,0,he,ge),at=!1,st=new oe,lt=new a,ut=!1,dt=!1,ft=new ni,pt=new L,mt=new fn,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function en(){return ae===null?_e:1}let P=n;function tn(e,n){return t.getContext(e,n)}let nn,an,F,sn,ln,I,dn,pn,hn,_n,tr,nr,rr,or,sr,cr,ur,dr,fr,mr,gr,R,_r;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ii,!1),t.addEventListener(`webglcontextrestored`,ai,!1),t.addEventListener(`webglcontextcreationerror`,oi,!1),P===null){let t=`webgl2`;if((P=tn(t,e))===null)throw tn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ei()}catch(e){throw t.removeEventListener(`webglcontextlost`,ii,!1),t.removeEventListener(`webglcontextrestored`,ai,!1),t.removeEventListener(`webglcontextcreationerror`,oi,!1),lr(`WebGLRenderer: `+e.message),e}function ei(){nn=new fo(P),nn.init(),gr=new np(P,nn),an=new _a(P,nn,e,gr),F=new ep(P,nn),an.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),ee=P.createFramebuffer(),te=P.createFramebuffer(),ne=P.createFramebuffer(),sn=new ho(P),ln=new gd,I=new tp(P,nn,F,ln,an,gr,sn),dn=new uo(A),pn=new gi(P),R=new ha(P,pn),hn=new po(P,pn,sn,R),_n=new _o(P,hn,pn,R,sn),dr=new go(P,an,I),sr=new eo(ln),tr=new hd(A,dn,nn,an,R,sr),nr=new lp(A,ln),rr=new nf,or=new lf(nn),ur=new ma(A,dn,F,_n,h,l),cr=new _f(A,_n,an),_r=new up(P,sn,an,F),fr=new ga(P,nn,sn),mr=new mo(P,nn,sn),sn.programs=tr.programs,A.capabilities=an,A.extensions=nn,A.properties=ln,A.renderLists=rr,A.shadowMap=cr,A.state=F,A.info=sn}g!==1009&&(k=new ts(g,t.width,t.height,s,r,i));let ti=new op(A,P);function ii(e){e.preventDefault(),pr(`WebGLRenderer: Context Lost.`),M=!0}function ai(){pr(`WebGLRenderer: Context Restored.`),M=!1;let e=sn.autoReset,t=cr.enabled,n=cr.autoUpdate,r=cr.needsUpdate,i=cr.type;ei(),sn.autoReset=e,cr.enabled=t,cr.autoUpdate=n,cr.needsUpdate=r,cr.type=i}function oi(e){lr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ci(e){let t=e.target;t.removeEventListener(`dispose`,ci),function(e){(function(e){let t=ln.get(e).programs;t!==void 0&&(t.forEach(function(e){tr.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tr.releaseShaderCache(e)})(e),ln.remove(e)}(t)}function li(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),ut===!0&&sr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,aa(e,t,r),e.side=0,e.needsUpdate=!0,aa(e,t,r),e.side=2):aa(e,t,r)}this.xr=ti,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=nn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ti.isPresenting?cn(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)lr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){cn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),F.viewport(ue.copy(nt).multiplyScalar(en()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),F.scissor(de.copy(rt).multiplyScalar(en()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(e){F.setScissorTest(at=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){tt=e},this.getClearColor=function(e){return e.copy(ur.getClearColor())},this.setClearColor=function(){ur.setClearColor(...arguments)},this.getClearAlpha=function(){return ur.getClearAlpha()},this.setClearAlpha=function(){ur.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ae!==null){let t=ae.texture.format;e=_.has(t)}if(e){let e=ae.texture.type,t=v.has(e),n=ur.getClearColor(),r=ur.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,P.clearBufferuiv(P.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,P.clearBufferiv(P.COLOR,0,b))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ii,!1),t.removeEventListener(`webglcontextrestored`,ai,!1),t.removeEventListener(`webglcontextcreationerror`,oi,!1),k!==null&&k.dispose(),ur.dispose(),rr.dispose(),or.dispose(),I.dispose(),ln.dispose(),dn.dispose(),_n.dispose(),hn.dispose(),R.dispose(),_r.dispose(),tr.dispose(),ti.dispose(),ti.removeEventListener(`sessionstart`,di),ti.removeEventListener(`sessionend`,pi),mi.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ht);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ht),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ae===null?A.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:mn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ln.get(r),y=C.state.lights;if(ut===!0&&(dt===!0||e!==le)){let t=e===le&&r.id===ce;sr.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==sr.numPlanes||v.numIntersection!==sr.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ia(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let w=v.currentProgram;(b===!0||S===!0)&&(w=S===!0?function(e,t,n,r,i){let a=ln.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=aa(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):aa(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=v.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,pt.setFromMatrixPosition(e.matrixWorld)),an.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,y.state.sunShadowMap,I),y.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,I),y.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,y.state.spotShadowMap,I),y.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,y.state.pointShadowMap,I)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,I),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,I),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,I));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&dr.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(fp===null&&(fp=new fi(dp,16,16,_t,ar),fp.name=`DFG_LUT`,fp.minFilter=rn,fp.magFilter=rn,fp.wrapS=gn,fp.wrapT=gn,fp.generateMipmaps=!1,fp.needsUpdate=!0),fp)),E){if(O.setValue(P,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&nr.refreshFogUniforms(k,a),nr.refreshMaterialUniforms(k,r,_e,ge,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}cu.upload(P,oa(v),k,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cu.upload(P,oa(v),k,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_r.update(n,w),_r.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=hn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;R.setup(i,r,s,n,c);let h,g=fr;if(c!==null&&(h=pn.get(c),(g=mr).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*en()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*en()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(nn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pn.get(c).bytesPerElement:1,o=ln.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),C=or.get(n),C.init(t),E.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),N!==null&&N.updateLights(C.state.lightsArray),dt=this.localClippingEnabled,(ut=sr.init(this.clippingPlanes,dt))===!0&&sr.setGlobalState(this.clippingPlanes,t),N!==null&&cr.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];li(o,n,t,e),r.add(o)}else li(i,n,t,e),r.add(i)}}),C=E.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ln.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ui=null;function di(){mi.stop()}function pi(){mi.start()}let mi=new hi;function _i(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?lt:st;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&mt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ft);let i=_n.update(e),a=e.material;a.visible&&S.push(e,i,a,n,mt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?lt:st;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_n.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),mt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),mt.copy(e.boundingSphere.center)),mt.applyMatrix4(e.matrixWorld).applyMatrix4(ft)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,mt.z,s,t)}}else a.visible&&S.push(e,i,a,n,mt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_i(i[e],t,n,r)}function ea(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),ut===!0&&sr.setGlobalState(A.clippingPlanes,n),r&&F.viewport(ue.copy(r)),i.length>0&&na(i,t,n),a.length>0&&na(a,t,n),o.length>0&&na(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ta(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=nn.has(`EXT_color_buffer_half_float`)||nn.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?ar:D,minFilter:on,samples:Math.max(4,an.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(pe),(me=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),gt&&ur.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),ut===!0&&sr.setGlobalState(A.clippingPlanes,r),na(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),nn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ra(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(pe,me),d!==void 0&&(r.viewport=d),A.toneMapping=u}function na(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ra(o,t,n,s,l,c)}}function ra(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ia(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function aa(e,t,n){t.isScene!==!0&&(t=ht);let r=ln.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=tr.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=tr.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ci),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sa(e,s),d}else s.uniforms=tr.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,A),d=tr.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sr.uniform),sa(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ia(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function oa(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sa(e,t){let n=ln.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ca(e){let t=ln.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=an.textureFormatReadable(e.format),t.__typeReadable=an.textureTypeReadable(e.type)),t}mi.setAnimationLoop(function(e){ui&&ui(e)}),typeof self<`u`&&mi.setContext(self),this.setAnimationLoop=function(e){ui=e,ti.setAnimationLoop(e),e===null?mi.stop():mi.start()},ti.addEventListener(`sessionstart`,di),ti.addEventListener(`sessionend`,pi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){lr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=ti.enabled===!0&&ti.isPresenting===!0,r=k!==null&&(ae===null||n)&&k.begin(A,ae);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ti.enabled===!0&&ti.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ti.cameraAutoUpdate===!0&&ti.updateCamera(t),t=ti.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,ae),C=or.get(e,E.length),C.init(t),C.state.textureUnits=I.getTextureUnits(),E.push(C),ft.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?lt.setFromArrayCamera(t):st.setFromProjectionMatrix(ft,er,t.reversedDepth),dt=this.localClippingEnabled,ut=sr.init(this.clippingPlanes,dt),S=rr.get(e,T.length),S.init(),T.push(S),this.info.render.frame++,ti.enabled===!0&&ti.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&_i(e,t,-1/0,A.sortObjects)}_i(e,t,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(C.state.lightsArray),A.sortObjects===!0&&S.sort(et,tt),(gt=ti.enabled===!1||ti.isPresenting===!1||ti.hasDepthSensing()===!1)&&ur.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),ut===!0&&sr.beginShadows();let i=C.state.shadowsArray;if(cr.render(i,e,t),ut===!0&&sr.endShadows(),(r&&k.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ta(n,r,e,i[t]);gt&&ur.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ea(S,e,n,n.viewport)}}else r.length>0&&ta(n,r,e,t),gt&&ur.render(e),ea(S,e,t)}ae!==null&&ie===0&&(I.updateMultisampleRenderTarget(ae),I.updateRenderTargetMipmap(ae)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),R.resetDefaultState(),ce=-1,le=null,E.pop(),E.length>0?(C=E[E.length-1],I.setTextureUnits(C.state.textureUnits),ut===!0&&sr.setGlobalState(A.clippingPlanes,C.state.camera)):C=null,T.pop(),S=T.length>0?T[T.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(e,t,n){let r=ln.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ln.get(e.texture).__webglTexture=t,ln.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ln.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ae=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=ln.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,F.viewport(ue),F.scissor(de),F.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,ln.get(e.texture).__webglTexture,ln.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ln.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ln.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?ln.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(nt).multiplyScalar(_e).round(),de.copy(rt).multiplyScalar(_e).round(),fe=at;if(n!==0&&(r=ee),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ue),F.scissor(de),F.setScissorTest(fe),i){let r=ln.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ln.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ln.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){lr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ln.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ca(o);if(u.__formatReadable===!1){lr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){lr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gr.convert(c),gr.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ln.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ca(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gr.convert(u),gr.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hr(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gr.convert(t.format),_=gr.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ln.get(e),r=ln.get(t),h=ln.get(n.__renderTarget),g=ln.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ln.has(e)){let n=ln.get(e),r=ln.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,te),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){ln.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){re=0,ie=0,ae=null,F.reset(),R.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}};function mp(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},s={},c=e[0].morphTargetsRelative,l=new o;l.morphTargetsRelative=c;let u=0;for(let o=0;o<e.length;++o){let d=e[o],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. Make sure all geometries have the same number of attributes.`),null;if(c!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;s[t]===void 0&&(s[t]=[]),s[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,o),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in a){let t=hp(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in s){let t=s[e][0].length;if(t!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<s[e].length;++r)t.push(s[e][r][n]);let r=hp(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}}return l}function hp(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?at:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ue(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var gp={solid:new ii({vertexColors:!0,flatShading:!0,roughness:.78,metalness:.02}),smooth:new ii({vertexColors:!0,roughness:.55,metalness:.05}),metal:new ii({vertexColors:!0,roughness:.32,metalness:.75}),glow:new en({vertexColors:!0,toneMapped:!0}),clear:new ii({vertexColors:!0,transparent:!0,opacity:.38,roughness:.08,metalness:.1,depthWrite:!1,side:2})};for(let e of Object.values(gp))e.userData.shared=!0;var _p=new ni,em=new k,tm=new _,nm=new L,rm=new L,im=class{finish;parts={solid:[],smooth:[],metal:[],glow:[],clear:[]};constructor(e=`solid`){this.finish=e}add(e,t,n={}){let r=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&r.deleteAttribute(e);r.attributes.normal||r.computeVertexNormals();let i=n.s??1;_p.compose(nm.set(...n.at??[0,0,0]),em.setFromEuler(tm.set(...(n.rot??[0,0,0]).map(e=>e*Math.PI/180))),typeof i==`number`?rm.set(i,i,i):rm.set(...i));let a=r.attributes.position.count,o=new Float32Array(a*3),s=new O(t),c=n.top?new O(n.top):null,l=n.glow?Math.max(1,n.glow):1,u=0,d=1;c&&(r.computeBoundingBox(),u=r.boundingBox.min.y,d=Math.max(u+1e-4,r.boundingBox.max.y));let f=r.attributes.position;for(let e=0;e<a;e++){let t=c?(f.getY(e)-u)/(d-u):0;o[e*3]=(c?s.r+(c.r-s.r)*t:s.r)*l,o[e*3+1]=(c?s.g+(c.g-s.g)*t:s.g)*l,o[e*3+2]=(c?s.b+(c.b-s.b)*t:s.b)*l}return r.setAttribute(`color`,new ue(o,3)),r.applyMatrix4(_p),_p.determinant()<0&&(r=am(r)),this.parts[n.clear?`clear`:n.glow?`glow`:n.smooth?`smooth`:this.finish].push(r),e.dispose(),this}box(e,t,n,r,i){return this.add(new ai(e,t,n),r,i)}cyl(e,t,n,r,i){return this.add(new x(e,t,n,i?.seg??10,1,!!i?.open),r,i)}cone(e,t,n,r){return this.add(new A(e,t,r?.seg??8),n,r)}ball(e,t,n){return this.add(new pn(e,n?.detail??1),t,n)}sphere(e,t,n){return this.add(new pi(e,n?.seg??16,Math.round((n?.seg??16)*.7)),t,n)}dome(e,t,n){return this.add(new pi(e,n?.seg??14,7,0,Math.PI*2,0,Math.PI/2),t,n)}torus(e,t,n,r){return this.add(new nt(e,t,r?.tubeSeg??6,r?.seg??20,r?.arc?r.arc*Math.PI/180:Math.PI*2),n,r)}lathe(e,t,n){return this.add(new tr(e.map(([e,t])=>new an(e,t)),n?.seg??14),t,n)}extrude(e,t,n,r){let i=new S(e.map(([e,t])=>new an(e,t)));for(let e of r?.holes??[])i.holes.push(new M(e.map(([e,t])=>new an(e,t))));let a=r?.bevel??0,o=new C(i,{depth:t,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1,steps:1});return o.translate(0,0,-t/2),this.add(o,n,r)}rod(e,t,n,r,i){let a=new L(...e),o=new L(...t),s=a.distanceTo(o);if(s<1e-4)return this;let c=new x(i?.r2??n,n,s,i?.seg??6);return c.applyQuaternion(new k().setFromUnitVectors(new L(0,1,0),o.clone().sub(a).normalize())),c.translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2),this.add(c,r,i)}tube(e,t,n,r){let i=new l(e.map(e=>new L(...e)),!!r?.closed);return this.add(new b(i,r?.seg??e.length*4,t,r?.radial??6,!!r?.closed),n,r)}put(e,t={}){let n=t.s??1;_p.compose(nm.set(...t.at??[0,0,0]),em.setFromEuler(tm.set(...(t.rot??[0,0,0]).map(e=>e*Math.PI/180))),typeof n==`number`?rm.set(n,n,n):rm.set(...n));let r=_p.clone(),i=r.determinant()<0;for(let t of Object.keys(this.parts))for(let n of e.parts[t]){let e=n.clone().applyMatrix4(r);this.parts[t].push(i?am(e):e)}return this}build(e={}){let t=new R;for(let n of Object.keys(this.parts)){let r=this.parts[n];if(!r.length)continue;let i=r.length===1?r[0]:mp(r,!1),a=new di(i,e.materials?.[n]??gp[n]);a.name=n,a.castShadow=(e.shadow??!0)&&n!==`glow`&&n!==`clear`,a.receiveShadow=n!==`glow`&&n!==`clear`,n===`clear`&&(a.renderOrder=5),t.add(a)}return this.parts={solid:[],smooth:[],metal:[],glow:[],clear:[]},t}};function am(e){for(let t of[`position`,`normal`,`color`]){let n=e.attributes[t];if(!n)continue;let r=n.array;for(let e=0;e<n.count;e+=3)for(let t=0;t<3;t++){let n=(e+1)*3+t,i=(e+2)*3+t,a=r[n];r[n]=r[i],r[i]=a}}return e}function om(e){e.traverse(e=>{e.geometry?.dispose?.();for(let t of Array.isArray(e.material)?e.material:e.material?[e.material]:[])if(!t.userData.shared){for(let e of Object.values(t))e?.isTexture&&e.dispose();t.dispose()}})}var sm=Math.PI/180,B=Math.PI*2,cm=new O,lm=new O,um={h:0,s:0,l:0},V=(e,t,n)=>`#`+cm.set(e).lerp(lm.set(t),n).getHexString();function dm(e,t,n=0,r=0){return cm.set(e).getHSL(um,j),`#`+cm.setHSL((um.h+r+1)%1,fm(um.s+n),fm(um.l+t),j).getHexString()}var H=(e,t=.14)=>dm(e,-t,.04,.012),U=(e,t=.12)=>dm(e,t,.03,-.012),fm=e=>e<0?0:e>1?1:e,W=(e,t,n)=>e+(t-e)*n,pm=[`#ff3b30`,`#ff8a1f`,`#ffd21f`,`#2fd36b`,`#25b7ea`,`#2f6bff`,`#9b4dff`],mm=[`#ff4d5e`,`#ffb01f`,`#ffe14d`,`#3fcf7f`,`#35b6f2`,`#8f6bff`,`#ff7ab8`],hm=e=>new L(...e),gm=new k,_m=new _,eh=new L,th=new L;function nh(e){let t=e.s??1,n=e.rot??[0,0,0],r=e.at??[0,0,0];return new ni().compose(eh.set(...r),gm.setFromEuler(_m.set(n[0]*sm,n[1]*sm,n[2]*sm)),typeof t==`number`?th.set(t,t,t):th.set(...t))}var G=class e extends im{push(e,t){return this.parts[t.clear?`clear`:t.glow?`glow`:t.smooth?`smooth`:`solid`].push(e),this}blob(e,t,n={}){let r=new pn(1,n.detail??1),i=r.attributes.position,a=i.count,o=(n.seed??1)*1.713,s=n.rough??.13,c=i.array;for(let t=0;t<a*3;t+=3){let r=c[t],i=c[t+1],a=c[t+2],l=e*(1+s*(Math.sin(r*3.1+o)*Math.cos(i*2.7-o*1.3)+Math.sin(a*3.7+o*.7+r*1.9)*.8+Math.sin(i*5.3+o*2.1+a*4.1)*.4)*.8);c[t]=r*l,c[t+1]=i*l,c[t+2]=a*l,n.floor!==void 0&&c[t+1]<e*n.floor&&(c[t+1]=e*n.floor)}r.deleteAttribute(`uv`),r.applyMatrix4(nh(n)),n.smooth?(r.deleteAttribute(`normal`),function(e){let t=e.attributes.position.array,n=t.length,r=new Map,i=e=>`${Math.round(t[e]*500)},${Math.round(t[e+1]*500)},${Math.round(t[e+2]*500)}`,a=new L,o=new L,s=new L,c=[];for(let e=0;e<n;e+=9){a.set(t[e+3]-t[e],t[e+4]-t[e+1],t[e+5]-t[e+2]),o.set(t[e+6]-t[e],t[e+7]-t[e+1],t[e+8]-t[e+2]),s.crossVectors(a,o);for(let t=0;t<9;t+=3){let n=i(e+t),a=r.get(n)??[0,0,0];a[0]+=s.x,a[1]+=s.y,a[2]+=s.z,r.set(n,a),c.push(n)}}let l=new Float32Array(n);c.forEach((e,t)=>{s.set(...r.get(e)).normalize(),l.set([s.x,s.y,s.z],t*3)}),e.setAttribute(`normal`,new ue(l,3))}(r)):r.computeVertexNormals();let l=1/0,u=-1/0;if(n.range)[l,u]=n.range;else for(let e=1;e<a*3;e+=3)l=Math.min(l,c[e]),u=Math.max(u,c[e]);let d=new O(t),f=new O(n.top??t),p=n.cap?new O(n.cap):null,m=new Float32Array(a*3),h=new O,g=n.glow?Math.max(1,n.glow):1,_=new L,v=new L,y=new L,b=n.jitter??.05;for(let e=0;e<a;e+=3){let t=e*3;_.set(c[t+3]-c[t],c[t+4]-c[t+1],c[t+5]-c[t+2]),v.set(c[t+6]-c[t],c[t+7]-c[t+1],c[t+8]-c[t+2]);let r=y.crossVectors(_,v).normalize().y,i=1+b*(K(e+o*97)*2-1);for(let e=0;e<3;e++){let a=c[t+e*3+1];h.copy(d).lerp(f,fm((a-l)/(u-l||1))),p&&r>(n.capAt??.55)&&h.lerp(p,.92),m[t+e*3]=h.r*i*g,m[t+e*3+1]=h.g*i*g,m[t+e*3+2]=h.b*i*g}}return r.setAttribute(`color`,new ue(m,3)),this.push(r,n)}surf(e,t,n,r,i={}){let a=[],s=[],c=i.closed?e:e+1,l=[];for(let r=0;r<=t;r++)for(let i=0;i<c;i++)a.push(...n(i/e,r/t));for(let n=0;n<t;n++)for(let r=0;r<e;r++){let o=n*c+r,u=n*c+(r+1)%c,d=o+c,f=u+c,p=(e,t,o,c)=>{let u=(e,t)=>Math.abs(a[e*3]-a[t*3])+Math.abs(a[e*3+1]-a[t*3+1])+Math.abs(a[e*3+2]-a[t*3+2])<1e-5;u(e,t)||u(t,o)||u(e,o)||(i.flip?s.push(e,o,t):s.push(e,t,o),l.push(...i.flip?[c[0],c[1],c[4],c[5],c[2],c[3]]:c,r,n))},m=r/e,h=(r+1)/e,g=n/t,_=(n+1)/t;p(o,u,f,[m,g,h,g,h,_]),p(o,f,d,[m,g,h,_,m,_])}let u=new o;u.setAttribute(`position`,new st(a,3)),u.setIndex(s),u.computeVertexNormals(),u=u.toNonIndexed();let d=u.attributes.position.count,f=new Float32Array(d*3),p=i.glow?Math.max(1,i.glow):1,m=typeof r==`function`&&!i.crisp&&(i.smooth||i.blend);for(let n=0;n<d/3;n++){let a=p*(1+(i.jitter??0)*(K(n*7.7+d)*2-1)),o=n*8;typeof r==`string`?cm.set(r):m||cm.set(r((l[o+6]+.5)/e,(l[o+7]+.5)/t));for(let e=0;e<3;e++)m&&cm.set(r(l[o+e*2],l[o+e*2+1])),f.set([cm.r*a,cm.g*a,cm.b*a],(n*3+e)*3)}if(u.setAttribute(`color`,new ue(f,3)),u.applyMatrix4(nh(i)),this.push(u,i),i.both){let e=u.clone();(function(e){for(let t of[`position`,`normal`,`color`]){let n=e.attributes[t].array;for(let e=0;e<n.length;e+=9)for(let t=0;t<3;t++){let r=n[e+3+t];n[e+3+t]=n[e+6+t],n[e+6+t]=r}}let t=e.attributes.normal.array;for(let e=0;e<t.length;e++)t[e]=-t[e]})(e),this.push(e,i)}return this}spin(e,t,n,r={}){let i=e.length-1;return this.surf(t,i,(t,n)=>{let[a,o]=e[Math.round(n*i)],s=t*B,c=r.wave?r.wave(t,n):1;return[Math.sin(s)*a*c,o,Math.cos(s)*a*c]},n,{...r,closed:!0})}loft(e,t,n,r={}){let i=new l(e.map(e=>hm(e.at)),!1,`centripetal`),a=e.length-1,o=a*(r.sub??1),s=new L,c=new L,u=new L,d=new L,f=new L(0,0,1),p=[];for(let t=0;t<=o;t++){let n=t/o,r=n*a,l=Math.min(a-1,Math.floor(r)),m=r-l,h=m*m*(3-2*m),g=(t,n)=>{let r=e[t].r;return typeof r==`number`?r:r[n]};i.getPoint(n,s),i.getTangent(n,c),u.copy(f).addScaledVector(c,-c.z).normalize(),d.crossVectors(u,c),p.push({P:s.clone(),S:u.clone(),N:d.clone(),a:W(g(l,0),g(l+1,0),h),b:W(g(l,1),g(l+1,1),h)})}return this.surf(t,o,(e,t)=>{let n=p[Math.round(t*o)],i=(e+t*(r.twist??0))*B,a=Math.cos(i)*n.a,s=Math.sin(i)*n.b;return[n.P.x+n.N.x*a+n.S.x*s,n.P.y+n.N.y*a+n.S.y*s,n.P.z+n.N.z*a+n.S.z*s]},n,{...r,closed:!0})}rbox(e,t,n,r,i={}){let a=Math.min(i.r??.12*Math.min(e,t,n),Math.min(e,t,n)*.49),o=e/2,s=t/2,c=n/2,l=[],u=(e,t,n,r)=>l.push(...e,...t,...n,...e,...n,...r);for(let e of[1,-1]){let t=(t,n,r,i)=>e>0?u(t,n,r,i):u(t,i,r,n);t([-o+a,-s+a,c*e],[o-a,-s+a,c*e],[o-a,s-a,c*e],[-o+a,s-a,c*e]),t([o*e,-s+a,c-a],[o*e,-s+a,-c+a],[o*e,s-a,-c+a],[o*e,s-a,c-a]),t([-o+a,s*e,c-a],[o-a,s*e,c-a],[o-a,s*e,-c+a],[-o+a,s*e,-c+a])}for(let e of[1,-1])for(let t of[1,-1]){let n=(n,r,i,a)=>e*t>0?u(n,r,i,a):u(n,a,i,r);n([o*e,s*t-a*t,-c+a],[o*e-a*e,s*t,-c+a],[o*e-a*e,s*t,c-a],[o*e,s*t-a*t,c-a]),n([-o+a,s*e,c*t-a*t],[-o+a,s*e-a*e,c*t],[o-a,s*e-a*e,c*t],[o-a,s*e,c*t-a*t]),n([o*e-a*e,-s+a,c*t],[o*e,-s+a,c*t-a*t],[o*e,s-a,c*t-a*t],[o*e-a*e,s-a,c*t]);for(let n of[1,-1]){let r=[[o*e,s*t-a*t,c*n-a*n],[o*e-a*e,s*t,c*n-a*n],[o*e-a*e,s*t-a*t,c*n]];e*t*n<0&&r.reverse(),l.push(...r[0],...r[1],...r[2])}}return this.add(ih(l),r,i)}taper(e,t,n,r,i,a,o={}){let s=new ai(1,1,1),c=s.attributes.position;for(let a=0;a<c.count;a++){let o=c.getY(a)>0;c.setXYZ(a,c.getX(a)*(o?n:e),c.getY(a)*i,c.getZ(a)*(o?r:t))}return s.computeVertexNormals(),this.add(s,a,o)}beam(e,t,n,r,i={}){let a=hm(e),o=hm(t),s=a.distanceTo(o);if(s<1e-4)return this;let c=new x((i.w2??n)*.7,n*.7,s,i.seg??4,1,!0);return c.rotateY(Math.PI/4),c.applyQuaternion(new k().setFromUnitVectors(new L(0,1,0),o.clone().sub(a).normalize())),c.translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2),this.add(c,r,i)}bulb(e,t,n,r=2.2){return this.add(new nr(e*1.15),t,{at:n,glow:r})}quad(e,t,n,r){return this.add(new g(e,t),n,r)}disc(e,t,n){return this.add(new ne(e,n?.seg??16),t,n)}gable(e,t,n,r,i={}){let a=i.th??.3,o=e/2;return this.extrude([[-o,0],[0,t],[o,0],[o,-a],[0,t-a],[-o,-a]],n,r,i)}eaves(e,t,n,r,i,a,o={}){let s=o.lift??n*.35,c=o.seg??6,l=o.rows??4,u=Math.max(.12,n*.1),d=o.edge??H(a),f=c*4,p=(e,t,n)=>{let r=Math.floor(e/c)%4,i=e%c/c*2-1,a=Math.abs(i)**3;return r===0?[i*t,n,a]:r===1?[t,-i*n,a]:r===2?[-i*t,-n,a]:[-t,i*n,a]},m=(a,o)=>{let[c,l,u]=p(a,W(e,r,o)/2,W(t,i,o)/2);return[c,n*o**1.45+s*u*(1-o)**2,l]},h={at:o.at,rot:o.rot,s:o.s};return this.surf(f,l,(e,t)=>m(Math.round(e*f),t),(e,t)=>Math.floor(e*f)%2?a:V(a,d,.28+t*.1),{...h,closed:!0}),this.surf(f,1,(e,t)=>{let n=m(Math.round(e*f)%f,0);return[n[0],n[1]-u*(1-t),n[2]]},d,{...h,closed:!0}),this.surf(f,1,(e,t)=>{let r=m(Math.round(e*f)%f,0);return t?[r[0],r[1]-u,r[2]]:[r[0]*.5,n*.12,r[2]*.5]},o.under??H(d,.08),{...h,closed:!0}),this}ring(e,t,n=0){for(let r=0;r<e;r++){let i=n+r/e*B;t(i,r,e=>Math.sin(i)*e,e=>Math.cos(i)*e)}return this}windows(e,t,n,r,i){let a=(i.ry??0)*sm,[o,s]=i.fill??[.6,.6],c=e/n,l=t/r,u=i.warm??[`#ffd27a`,`#ffe6a8`,`#ffbf5a`];for(let t=0;t<r;t++)for(let r=0;r<n;r++){let n=(r+.5)*c-e/2,d=i.rng()<(i.lit??.3),f=Math.cos(a),p=Math.sin(a),m=e=>[i.at[0]+f*n+p*e,i.at[1]+(t+.5)*l,i.at[2]-p*n+f*e];i.frame&&this.quad(c*o+.24,l*s+.24,i.frame,{at:m(.015),rot:[0,i.ry??0,0]}),this.quad(c*o,l*s,d?u[Math.floor(i.rng()*u.length)]:i.glass??`#5d86ad`,{at:m(.04),rot:[0,i.ry??0,0],glow:d?i.glow??1.3:void 0,top:d?void 0:U(i.glass??`#5d86ad`,.16)})}return this}eye(t,n={}){let r=new e,[i,a]=n.look??[0,0];return r.sphere(t,`#ffffff`,{s:[1,1.12,.55],smooth:!0,seg:10}).sphere(t*.62,n.iris??`#241a33`,{at:[i*t*.3,a*t*.3,t*.34],s:[1,1.12,.45],smooth:!0,seg:8}),r.sphere(t*.2,`#ffffff`,{at:[i*t*.3-t*.2,a*t*.3+t*.3,t*.6],glow:1,seg:5}),this.put(r,n)}text(e,t,n,r={}){let i=r.vertical?Array.from(e):[e],a=i.length;return i.forEach((e,i)=>{let o=function(e,t){let n=t+e,r=ah.get(n);if(r)return r;let i=[];if(typeof document>`u`)return i;let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0}),s=`900 ${t}px "Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif`;o.font=s;let c=a.width=Math.ceil(o.measureText(e).width)+6,l=a.height=Math.ceil(t*1.3)+4;o.font=s,o.textBaseline=`middle`,o.fillText(e,3,l/2);let u=o.getImageData(0,0,c,l).data,d=(e,t)=>u[(t*c+e)*4+3]/255,f=(e,n)=>[(e-c/2+.5)/t,(l/2-n-.5)/t,0];for(let e=0;e<l-1;e++){let t=-1,n=n=>{if(t>=0){let[r,a,o,s]=[f(t,e+1),f(n,e+1),f(n,e),f(t,e)];i.push(...r,...a,...o,...r,...o,...s),t=-1}};for(let r=0;r<c-1;r++){let a=[[r,e+1,d(r,e+1)],[r+1,e+1,d(r+1,e+1)],[r+1,e,d(r+1,e)],[r,e,d(r,e)]],o=a.filter(e=>e[2]>.5).length;if(o===4){t<0&&(t=r);continue}if(n(r),!o)continue;let s=[];a.forEach((e,t)=>{let n=a[(t+1)%4];if(e[2]>.5&&s.push(f(e[0],e[1])),e[2]>.5!=n[2]>.5){let t=(.5-e[2])/(n[2]-e[2]);s.push(f(e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t))}});for(let e=1;e<s.length-1;e++)i.push(...s[0],...s[e],...s[e+1])}n(c-1)}return ah.set(n,i),i}(e,r.res??18);if(!o.length)return;let s=ih(o);s.scale(t,t,t),s.translate(0,((a-1)/2-i)*t*1.06,0),this.add(s,n,r)}),this}geometry(e=0){let t=Object.values(this.parts).flat(),n=t.length?mp(t,!1):new o;return e&&rh(n,e),n}build(e={}){if(e.ao!==0)for(let t of[`solid`,`smooth`])for(let n of this.parts[t])rh(n,e.ao??.2);return super.build(e)}};function rh(e,t){let n=e.attributes.position,r=e.attributes.color;if(n)for(let e=0;e<n.count;e++){let i=n.getY(e);if(i<1.1){let n=1-t*(1-fm(i/1.1))**1.5;r.setXYZ(e,r.getX(e)*n,r.getY(e)*n,r.getZ(e)*n)}}}var K=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function ih(e){let t=new o;return t.setAttribute(`position`,new st(e,3)),t.computeVertexNormals(),t}var ah=new Map,oh={value:0},sh=new ii({vertexColors:!0,roughness:.8,side:2});sh.userData.shared=!0,sh.onBeforeCompile=e=>{e.uniforms.uT=oh,e.vertexShader=`attribute vec2 aw; uniform float uT;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
 objectNormal = normalize(objectNormal + vec3(cos(aw.y - uT * 5.0) * aw.x * 1.4, 0.0, 0.0) * -sign(objectNormal.z + 1e-4));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 transformed.z += sin(aw.y - uT * 5.0) * aw.x; transformed.y += cos(aw.y * 0.7 - uT * 3.3) * aw.x * 0.35;`)};function ch(e,t){let n=e.geometry(),r=n.attributes.position,i=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)i.set(t(r.getX(e),r.getY(e)),e*2);n.setAttribute(`aw`,new ue(i,2));let a=new di(n,sh);return a.castShadow=!0,a}function lh(e,t,n,r={}){let i=new G,a=r.taper??0;return i.surf(6,2,(n,i)=>[n*e*(r.swallow&&Math.abs(i-.5)<.1&&n>.99?.75:1),-t+i*t*(1-a*n)+a*n*t/2,0],r.paint??n,{}),ch(i,t=>[Math.min(1,t/e)*e*.1,t/e*5])}var uh=new en({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1});uh.userData.shared=!0;function dh(e,t,n,r,i=.4){let a=new x(n,t,e,16,5,!0).translate(0,e/2,0),o=a.attributes.position,s=new O(r),c=new Float32Array(o.count*4);for(let t=0;t<o.count;t++)c.set([s.r,s.g,s.b,i*(1-o.getY(t)/e)**1.6],t*4);a.setAttribute(`color`,new ue(c,4)),a.deleteAttribute(`uv`);let l=new di(a,uh);return l.renderOrder=6,l.userData.fx=!0,l}var fh=new t({vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1});fh.userData.shared=!0;var ph=new ni,mh=new k,hh=new _,gh=new L,_h=new L;function eg(e,t,n,r,i,a=0,o=0,s=0,c=1,l=c){e.setMatrixAt(t,ph.compose(gh.set(n,r,i),mh.setFromEuler(hh.set(a,o,s)),_h.set(c,l,c)))}function tg(e,t,n){let r=new gr(e,n.mat??gp.solid,t);if(r.boundingSphere=new le(new L(n.bound[0],n.bound[1],n.bound[2]),n.bound[3]),r.castShadow=n.shadow??!0,r.receiveShadow=r.castShadow,n.colors)for(let e=0;e<t;e++)r.setColorAt(e,cm.set(n.colors[e%n.colors.length]));return r}function ng(e,t){let n=new G().blob(1,t.color??`#dfe6ee`,{top:t.top??`#ffffff`,detail:1,smooth:!0,rough:.08,jitter:0}).geometry(),[r,i,a]=t.at,o=t.drift??[0,0,0],s=t.life??4,c=t.spread??.5,l=t.seed??1,u=tg(n,e,{mat:fh,bound:[r+o[0]/2,i+t.rise/2,a+o[2]/2,t.rise+t.size*3+Math.abs(o[0])+Math.abs(o[2])],shadow:!1});return u.renderOrder=4,u.userData.fx=!0,{mesh:u,update(n){for(let d=0;d<e;d++){let f=n/s+d/e,p=f-Math.floor(f),m=K(Math.floor(f)*13+d*7+l)*B,h=c*(.3+p),g=t.size*Math.sin(Math.min(1,p*1.15)*Math.PI)**.7*(.5+p)+.001;eg(u,d,r+Math.cos(m)*h+o[0]*p*p,i+t.rise*p,a+Math.sin(m)*h+o[2]*p*p,0,m,0,g)}u.instanceMatrix.needsUpdate=!0}}}var q=(...e)=>{let t=new R;return e.length&&t.add(...e),t},rg=(e,t,n,r,i=0)=>(e.position.set(t,n,r),e.rotation.y=i*sm,e);function J(e,t,n=0){return t(n,og),{object:e,update:e=>{oh.value=e.time,t(e.time+n,e)},dispose(){e.traverse(e=>{e.isInstancedMesh&&e.dispose()})}}}var ig=()=>{},ag={shake:ig,flash:ig,drops:ig,tint:ig,sound:ig,darkness:ig,fog:ig,reverb:ig,burst:ig,collect:ig},og={time:0,dt:0,riding:!1,s:0,rider:0,v:0,lean:0,handsUp:!1,camera:new te,head:new L(0,-1e5,0),fx:ag},sg={sunset:`#c98a35`,neon:`#2c7d8c`,snow:`#5d9270`,jungle:`#2f8d3b`,candy:`#ff9fce`,volcano:`#5b4a3c`,wafu:`#6f9f45`,horror:`#465a3c`,cyber:`#1f8a94`,desert:`#94a845`,space:`#8a78ff`},cg=(e,t)=>e.o.color?e.c:sg[e.theme]??t,lg=`#7a5230`,ug={desert:[`#a4532f`,`#e39a62`],volcano:[`#2b2226`,`#5a474a`],space:[`#5b5878`,`#a8a5c4`],candy:[`#8b4a2f`,`#c98a5f`],neon:[`#2c3158`,`#5a62a0`],cyber:[`#1c2440`,`#48548a`],horror:[`#3c443f`,`#78816f`],ocean:[`#9b8d74`,`#e0d3b4`],sunset:[`#6e4a44`,`#c08a68`],snow:[`#6f8296`,`#a9bccd`]},dg=e=>ug[e]??[`#73787f`,`#b9bfc4`];function fg(e,t,n,r,i,a=6){e.loft([{at:[0,-.2,0],r:n*1.7},{at:[r*.1,t*.12,0],r:n*1.05},{at:[r*.5,t*.55,0],r:n*.85},{at:[r,t,0],r:n*.55}],a,(e,t)=>K(Math.round(e*40)+Math.round(t*9)*7)>.5?i:H(i,.05),{})}function pg(e,t,n,r,i,a,o,s,c,l=!1){let u=e=>(e%2?.8:1.06)*(.93+.14*K(s+e)),d=e=>(e%2?.16:-.1)*r;e.surf(i,2,(e,a)=>{let o=Math.round(e*i)%i,c=e*B+s;if(a===1)return[0,t+r,0];let l=a===0?1:.52,f=a===0?1:.35;return[Math.sin(c)*n*l*W(1,u(o),f),t+(a===0?d(o):r*.4),Math.cos(c)*n*l*W(1,u(o),f)]},(e,t)=>t<.5?V(a,o,.25+.3*K(Math.floor(e*i)+s)):V(a,o,.72),{closed:!0}),l||e.surf(i,1,(e,a)=>{let o=Math.round(e*i)%i,c=e*B+s;return a?[Math.sin(c)*n*u(o),t+d(o),Math.cos(c)*n*u(o)]:[0,t+r*.22,0]},H(a,.06),{closed:!0}),c&&e.surf(i,1,(e,a)=>{let o=Math.round(e*i)%i,c=e*B+s,l=(o%2?.42:.74)*(.9+.2*K(s*3+o));return a?[0,t+r*1.05,0]:[Math.sin(c)*n*l,t+r*(1-l)*.95+.1,Math.cos(c)*n*l]},e=>Math.floor(e*i)%2?c:V(c,`#c4dcf2`,.4),{closed:!0})}function mg(e,t){let n=new G,r=cg(e,e.c),i=Math.floor(e.rng()*99),a=e.lod?3:5,o=t?`#ffffff`:void 0;n.cyl(.32,.5,2.6,lg,{at:[0,1.2,0],seg:6,top:H(lg)});for(let t=0;t<a;t++){let s=t/(a-1);pg(n,W(1.5,7.7,s),W(2.6,1.15,s),W(3.7,3.2,s),e.lod?8:12,H(r,.1-s*.05),U(r,.06+s*.1),i+t*1.7,o,e.lod)}return n}function hg(e,t,n,r,i,a,o,s,c=5){let l=Math.cos(i),u=Math.sin(i);e.surf(2,c,(e,i)=>{let o=Math.sin(i**.75*Math.PI)*n*(Math.round(i*c)%2?1:.72)+.03,s=(e-.5)*2,d=t*i*(1-.18*i),f=1.7*i*t*.35-r*i*i-Math.abs(s)*o*.55;return[a[0]+l*d-u*s*o,a[1]+f,a[2]-u*d-l*s*o]},(e,t)=>V(o,s,t*.75+(e<.5?.25:0)),{both:!0})}function gg(e,t,n,r,i=.5,a={}){let o=a.n??5;i&&e.beam([t[0],t[1]-i,t[2]],t,.035,`#4c9a3a`,{seg:3});let s=[.52,1,1];e.surf(o*3,1,(e,t)=>{let r=Math.round(e*o*3),i=(Math.floor(r/3)+[0,.24,.76][r%3])/o*B,a=t?n*s[r%3]:0;return[Math.sin(i)*a,t&&r%3?.22*n:0,Math.cos(i)*a]},e=>Math.floor(e*o*3)%3==1?U(r,.05):r,{closed:!0,flip:!0,both:!a.rot,at:t,rot:a.rot}),e.ball(n*.26,a.eye??`#ffd84a`,{at:[t[0],t[1]+.05*n,t[2]],detail:0})}var _g=(e,t,n,r,i)=>{for(let a=0;a<t;a++){let t=i()*B,o=Math.sqrt(i())*n;e.disc(.14+i()*.08,r[a%r.length],{at:[Math.cos(t)*o,.05+i()*.03,Math.sin(t)*o],rot:[-90+i()*20-10,0,i()*360],seg:4})}},e_={tree(e){let t=new G,n=cg(e,e.c),r=H(n,.13),i=dm(n,.13,.02,-.03),a=e.rng()*50,o=[2.6,8.2];if(e.lod)return t.cyl(.24,.42,3.4,lg,{at:[0,1.6,0],seg:5,top:H(lg)}),t.blob(2.35,r,{at:[0,4.7,0],s:[1,.92,1],top:i,range:o,seed:a,rough:.16}).blob(1.5,r,{at:[.9,6.5,.3],top:i,range:o,seed:a+3,detail:0,rough:.1});fg(t,4,.42,.25,lg,7);for(let[e,n]of[[.5,1.5],[2.7,1.3],[4.4,1.2]])t.beam([.12,2.4,0],[Math.cos(e)*n,4.2,Math.sin(e)*n],.17,lg,{w2:.09,seg:5});if([[0,5,0,2.05],[1.35,4.5,.6,1.35],[-1.3,4.7,.5,1.4],[.2,4.4,-1.25,1.4],[.35,4.2,1.4,1.15],[.4,6.6,.1,1.45],[-.7,6.2,-.5,1.2]].forEach(([n,s,c,l],u)=>t.blob(l,r,{at:[n,s,c],s:[1,.9,1],top:i,range:o,seed:a+u*3,cap:e.snow?`#ffffff`:void 0,capAt:.7,detail:u?1:2})),!e.o.color&&(e.theme===`park`||e.theme===`sky`))for(let[e,n,r]of[[1.3,4.6,1.75],[-.9,5.3,1.75],[.5,6.1,1.6],[-1.9,4.4,1.6],[2.4,4.2,.7]])t.ball(.24,`#e8332a`,{at:[e,n,r],top:`#ff7a5a`,detail:0});return t},pine:e=>mg(e,e.snow),snowpine:e=>mg(e,!0),palm(e){let t=new G,n=e.theme===`candy`?`#5fd7b0`:e.theme===`neon`||e.theme===`cyber`?`#1fae9a`:`#3f9e3c`,r=e.lod?4:11,i=[1,7.6,0];t.loft(Array.from({length:r+1},(e,t)=>({at:(e=>[+e*e+.1*Math.sin(e*3),e*7.6,0])(t/r),r:W(.42,.2,t/r)*(t%2?1.16:.9)})),e.lod?5:7,(e,t)=>Math.floor(t*r)%2?`#a07a4c`:`#84603a`,{}),t.cone(.62,.7,`#84603a`,{at:[0,.25,0],seg:7});let a=e.lod?6:9;for(let r=0;r<a;r++)hg(t,3.5+.3*K(r+3),.62,3.2+1.3*K(r*3+1),r/a*B+.3,i,H(n,.1),U(n,.13),e.lod?3:6);if(!e.lod){for(let e=0;e<4;e++)hg(t,2.4,.42,.5,e/4*B+.9,[i[0],i[1]+.05,i[2]],n,U(n,.2),4);for(let e of[.6,2.4,4.6])t.ball(.3,`#6d4526`,{at:[1+Math.cos(e)*.34,7.3,Math.sin(e)*.34],top:`#a8713e`})}return t},sakura(e){let t=new G,n=e.c,r=dm(n,-.13,.1,-.005),i=V(n,`#ffffff`,.42),a=`#5a4038`,o=e.rng()*40,s=[3,8.1];return e.lod?(t.beam([0,0,0],[.3,3.4,0],.4,a,{w2:.24,seg:5}),t.blob(2.7,r,{at:[.2,4.9,0],s:[1.25,.82,1.2],top:i,range:s,seed:o,rough:.2}).blob(1.6,r,{at:[-.6,6.5,.2],top:i,range:s,seed:o+1,detail:0})):(t.loft([{at:[.1,-.2,0],r:.95},{at:[0,.6,0],r:.55},{at:[-.35,1.8,.1],r:.46},{at:[.1,3,0],r:.36},{at:[.5,4.6,-.2],r:.15}],7,a,{jitter:.12}),t.tube([[-.3,1.7,.1],[-1.3,2.7,.3],[-2.1,4.1,.2]],.2,a,{seg:5,radial:5}).tube([[0,2.6,0],[1.1,3.2,.5],[2.2,4.3,.4]],.18,a,{seg:5,radial:5}).tube([[-.1,2.2,0],[-.2,3.2,-1.1],[-.4,4.2,-1.8]],.15,a,{seg:4,radial:5}),[[.3,5.6,0,1.95],[-2.2,4.8,.3,1.5],[2.35,4.9,.4,1.5],[-.5,4.9,-1.9,1.45],[.5,4.5,1.9,1.3],[1.2,6.5,-.4,1.3],[-1.1,6.5,.3,1.35],[-1.9,3.9,1.4,.8],[2.6,3.8,1.2,.75]].forEach(([e,n,a,c],l)=>t.blob(c,r,{at:[e,n,a],s:[1.08,.8,1.08],top:i,range:s,seed:o+l*5,rough:.17,jitter:.045})),_g(t,22,3.6,[n,i,U(n,.06)],e.rng),t)},maple(e){let t=new G,n=e.c,r=dm(n,-.17,.12,-.025),i=dm(n,.03,.14,.035),a=`#5b4334`,o=e.rng()*40,s=[2.6,8.1];if(e.lod)return t.beam([0,0,0],[0,3.2,0],.36,a,{w2:.2,seg:5}),t.blob(2.6,r,{at:[0,4.3,0],s:[1.2,.62,1.2],top:i,range:s,seed:o,rough:.2}).blob(1.8,r,{at:[.2,6.3,0],s:[1.1,.7,1.1],top:i,range:s,seed:o+1,detail:0});t.loft([{at:[0,-.2,0],r:.8},{at:[.05,.6,0],r:.44},{at:[.3,2.4,0],r:.34},{at:[0,5.6,0],r:.12}],7,a,{jitter:.12});for(let[e,n,r]of[[.3,2.4,2.2],[2.5,2.9,2.3],[4.4,3.3,1.7],[5.4,2.2,1.6]])t.beam([.2,n,0],[Math.cos(e)*r,n+1.3,Math.sin(e)*r],.15,a,{w2:.07,seg:4});return[[2,3.9,.7,1.5],[-1.95,4.1,.8,1.55],[.2,4.1,-1.8,1.5],[.3,4.1,1.95,1.3],[.9,5.6,-.3,1.55],[-1,5.8,.2,1.4],[.1,7.1,0,1.15]].forEach(([e,n,a,c],l)=>t.blob(c,r,{at:[e,n,a],s:[1.12,.62,1.12],top:i,range:s,seed:o+l*5,rough:.2,jitter:.08})),_g(t,20,3.4,[n,i,`#f2b134`],e.rng),t},deadtree(e){let t=new G,n=e.theme===`horror`?`#4b4650`:e.theme===`volcano`?`#2c2326`:`#7d6a58`,r=e.rng;t.loft([{at:[0,-.2,0],r:1},{at:[.05,.5,0],r:.52},{at:[-.25,2,.05],r:.42},{at:[.25,3.6,0],r:.3},{at:[.05,5.2,0],r:.19},{at:[.5,7.7,.1],r:.02}],e.lod?5:7,n,{jitter:.14});let i=(a,o,s,c,l,u)=>{let d=[a[0]+Math.cos(o)*c*.55,a[1]+s*c*.35,a[2]+Math.sin(o)*c*.4],f=[a[0]+Math.cos(o)*c,a[1]+s*c,a[2]+Math.sin(o)*c*.7];t.beam(a,d,l,n,{w2:l*.7,seg:4}).beam(d,f,l*.7,U(n,.03),{w2:.015,seg:4}),u>0&&(i(d,o+.8+r()*.3,.9,c*.6,l*.6,u-1),e.lod||i(d,o-.9,.5,c*.5,l*.5,u-1))};if(i([-.15,2.6,0],2.9,.75,2.5,.2,e.lod?0:2),i([.2,3.5,0],.2,.7,2.4,.18,e.lod?1:2),i([.1,4.7,0],2.4,1,1.9,.13,1),e.lod||(i([0,3.1,0],4.6,.7,2,.15,1),i([0,4.2,0],1.6,.8,1.6,.12,1)),!e.lod){t.disc(.3,`#1a1216`,{at:[-.22,2.25,.43],rot:[-4,0,0],s:[.8,1.25,1],seg:9}),t.ball(.34,`#8a6a4a`,{at:[-1.45,4.02,.05],s:[.9,1.25,.85],top:`#b08a62`}).cone(.1,.2,`#8a6a4a`,{at:[-1.64,4.48,.05],seg:4}).cone(.1,.2,`#8a6a4a`,{at:[-1.26,4.48,.05],seg:4}).cone(.06,.12,`#ffb01f`,{at:[-1.45,4.1,.34],rot:[100,0,0],seg:4});for(let e of[-.12,.12])t.disc(.1,`#ffe14d`,{at:[-1.45+e,4.2,.32],glow:1.6,seg:8}).disc(.045,`#201018`,{at:[-1.45+e,4.2,.335],seg:6})}return t},bamboo(e){let t=new G,n=e.lod?4:8,r=e.rng,i=e.theme===`neon`||e.theme===`cyber`?`#2aa890`:`#6fae3c`;for(let a=0;a<n;a++){let o=((a+.5)/n-.5)*5.6+(r()-.5)*.7,s=(r()-.5)*3.4,c=8.5+r()*3,l=(r()-.5)*1.1,u=(r()-.5)*.6,d=dm(i,(r()-.5)*.1,0,(r()-.5)*.04),f=e=>[o+l*e*e,c*e,s+u*e*e],p=e.lod?2:5;if(t.loft(Array.from({length:p+1},(e,t)=>({at:f(t/p),r:W(.21,.09,t/p)})),5,(e,t)=>Math.floor(t*p)%2?d:U(d,.06),{}),!e.lod)for(let e=1;e<p;e++){let n=f(e/p);t.cyl(.235-e*.02,.235-e*.02,.1,U(d,.2),{at:n,seg:5,open:!0})}let m=e.lod?5:11;for(let e=0;e<m;e++){let n=f(.42+e/m*.58),i=r()*B,a=1.15+r()*.7,o=-.35-r()*.4;t.surf(1,2,(e,t)=>{let r=(e-.5)*.7*Math.sin((t*.8+.2)*Math.PI);return[n[0]+Math.cos(i)*a*t-Math.sin(i)*r,n[1]+(.35+o*t)*t*a,n[2]+Math.sin(i)*a*t+Math.cos(i)*r]},U(d,.05+r()*.1),{both:!0})}}return t},cactus(e){let t=new G,n=e.theme===`candy`?`#56d3a4`:`#3f9a55`,r=e.lod?6:14,i=e=>Math.floor(e*r)%2?n:U(n,.09),a=(e,n)=>{let a=e.map((t,r)=>({at:t,r:r===e.length-1?n*.5:n*(r?1:.88)})),o=e[e.length-1];a.push({at:[o[0],o[1]+n*.42,o[2]],r:.02}),t.loft(a,r,i,{crisp:!0})};return a([[0,-.1,0],[0,1.2,0],[0,3.2,0],[0,4.4,0]],.56),a([[-.4,1.7,0],[-1.05,1.75,0],[-1.2,2.3,0],[-1.2,3.3,0]],.3),a([[.4,2.3,0],[.98,2.35,0],[1.12,2.9,0],[1.12,3.7,0]],.27),e.lod||(gg(t,[0,4.6,0],.5,`#ff6fa5`,0,{n:6}),gg(t,[1.12,3.8,0],.34,`#ffb03a`,0,{n:5}),t.blob(.4,`#b9623a`,{at:[1.05,.15,.5],top:`#e39a62`,seed:4}).blob(.26,`#b9623a`,{at:[.62,.1,.78],top:`#e39a62`,seed:9})),t},bush(e){let t=new G,n=cg(e,e.c),r=H(n,.13),i=dm(n,.12,.02,-.03),a=[0,2.1],o=e.rng()*30;if(e.lod)return t.blob(1.15,r,{at:[0,.75,0],s:[1.35,.95,1.1],top:i,range:a,seed:o,floor:-.7,rough:.2});[[0,.95,0,1.15],[-1.2,.68,.2,.85],[1.2,.7,.1,.88],[.55,.6,.85,.72],[-.5,.55,.9,.66],[.2,.7,-.75,.85]].forEach(([n,s,c,l],u)=>t.blob(l,r,{at:[n,s,c],top:i,range:a,seed:o+u*7,floor:-.75,cap:e.snow?`#ffffff`:void 0,capAt:.65}));let s=e.snow?`#e8332a`:e.theme===`candy`?`#ffffff`:`#ff8fb8`;for(let e=0;e<9;e++){let n=e*2.4,r=.55+K(e)*.95,i=1.75-r*.55;t.ball(.13,e%3?s:`#fff3c4`,{at:[Math.cos(n)*i*1,r,Math.abs(Math.sin(n))*i*.85+.25],detail:0})}return t},flowers(e){let t=new G,n=e.rng,r=[e.c,e.c,`#ffffff`,`#ffd84a`,U(e.c,.16)];if(e.lod){for(let e=0;e<5;e++)gg(t,[(n()-.5)*1.8,.45+n()*.25,(n()-.5)*1.6],.24,r[e%5],.6,{rot:[20,n()*90,0],n:4});return t}t.rbox(6,.42,3,`#d8d2c6`,{at:[0,.16,0],r:.16,top:`#f7f3ea`}).box(5.5,.1,2.5,`#6b4630`,{at:[0,.38,0]});for(let e=0;e<3;e++)for(let i=0;i<8;i++){let a=-2.4+i*.69+e%2*.3+(n()-.5)*.12,o=-.85+e*.8;t.blob(.34,`#3f8a35`,{at:[a,.45,o-.1],top:`#6cbf4c`,seed:i,detail:0}),gg(t,[a,.8+n()*.16-e*.05,o],.33,r[(i+e*2)%5],0,{rot:[34,(K(i+e)-.5)*50,0],n:5})}return t},sunflower(e){let t=new G,n=(n,r,i,a,o)=>{t.loft([{at:[n,0,r],r:.1},{at:[n+.08,i*.5,r],r:.085},{at:[n,i,r-.12],r:.07}],5,`#4f9a38`,{});for(let[e,a]of[[.3,.28],[2.8,.42],[.9,.58]])hg(t,.85,.24,.55,e,[n+.05,i*a,r],`#3f8a35`,`#74bf4c`,3);let s=new G,c=e.lod?9:14;for(let[e,t,n]of[[1,0,`#ffb61f`],[.86,.5,`#ffd93a`]])s.surf(c*2,1,(n,r)=>{let i=Math.round(n*c*2),o=(n+t/c)*B,s=r?i%2?a*e:a*.5:a*.3;return[Math.cos(o)*s,Math.sin(o)*s,r?(i%2?.1:.04)+t*.1:t*.1]},n,{closed:!0,both:!t});s.spin([[a*.48,0],[a*.42,.14],[a*.24,.2],[0,.17]],12,(e,t)=>[`#6b3f1c`,`#8a5a26`,`#4a2a14`][Math.floor(t*3)],{crisp:!0,rot:[90,0,0],at:[0,0,.08]}),t.put(s,{at:[n,i,r],rot:[-8,o,0]})};return n(0,0,3.15,.92,6),e.lod?n(.85,.2,2.1,.62,18):(n(-.98,.25,2.25,.68,-14),n(.98,.3,1.95,.62,18)),t},mushroom(e){let t=new G,n=e.c,r=e.lod,i=(e,i,a,o,s)=>{let c=new G,l=r?9:a<1?12:20;if(c.spin([[.75,0],[.62,.6],[.5,2],[.52,3.6],[.7,4.3]],r?6:10,(e,t)=>V(`#e6d6b8`,`#fffaf0`,t),{smooth:!r}),c.spin([[.55,4.05],[2.75,3.85],[2.98,4.02]],l,e=>Math.floor(e*l)%2?`#f4e2c6`:`#d9bf98`,{crisp:!0}),c.spin([[2.98,4.02],[2.9,4.5],[2.45,5.4],[1.6,6.2],[.7,6.62],[0,6.72]],l,(e,t)=>V(H(n,.1),U(n,.05),t*1.1),{smooth:!r}),!r){c.spin([[.95,3.1],[.6,3.45],[.52,3.6]],10,`#fff6e6`,{wave:e=>1+.08*Math.sin(e*B*5),both:!0});let e=[[0,90,.55],[.4,48,.62],[1.5,40,.45],[2.5,52,.56],[3.7,42,.6],[4.8,50,.5],[5.6,38,.4],[.95,20,.4],[2.1,18,.36],[3.1,20,.42],[4.3,18,.38],[6.1,18,.36]];for(let[t,n,r]of a<1?e.slice(0,7):e){let e=n*sm,i=4.05+Math.sin(e)*2.68,a=Math.cos(e)*2.92;c.put(new G().spin([[r,-.12],[r*.86,.1],[0,.17]],8,`#fffaf2`,{smooth:!0}),{at:[Math.sin(t)*a,i,Math.cos(t)*a],rot:[90-n*.95,t/sm,0]})}}t.put(c,{at:[e,0,i],s:a,rot:[0,s*70,o]})};if(i(0,0,1,3,0),!r){i(2,1.35,.36,-9,1),i(-1.9,1.5,.27,11,2);for(let e=0;e<6;e++)t.beam([-1+e*.4,0,1.5+K(e)*.5],[-1.1+e*.44,.6,1.6],.07,`#5fae45`,{w2:.01,seg:3})}return t},rock(e){let t=new G,[n,r]=dg(e.theme),i=(e=>({snow:`#ffffff`,jungle:`#6fae3f`,park:`#8ccf5c`,sky:`#8fd46a`,wafu:`#94b85a`,candy:`#fff3fa`,desert:void 0,volcano:void 0,horror:`#5d6e45`,neon:void 0})[e.theme])(e),a=e.rng()*60;if(e.lod)return t.blob(1.9,n,{at:[0,1,0],s:[1.2,.95,1.05],top:r,seed:a,rough:.24,cap:i,floor:-.6,jitter:.1});t.blob(2.1,n,{at:[-.3,1.5,-.2],s:[1,1.08,1],top:r,seed:a,rough:.22,cap:i,floor:-.8,jitter:.1}).blob(1.2,n,{at:[1.6,.72,.7],top:r,seed:a+4,rough:.24,cap:i,floor:-.7,jitter:.1}).blob(.75,n,{at:[-1.75,.45,1.3],top:r,seed:a+9,rough:.2,cap:i,floor:-.7,jitter:.1});for(let n=0;n<9;n++){let r=n*.75-.4,a=Math.cos(r)*2.3,o=Math.abs(Math.sin(r))*1.9+.2;i&&!e.snow&&t.beam([a,0,o],[a+(K(n)-.5)*.5,.7+K(n+3)*.4,o+.1],.09,H(i,.1),{w2:.01,seg:3})}return t},crystal(e){let t=e.c,n=new G,r=V(U(t,.2),`#ffffff`,.35),i=dm(t,-.2,.1,.05),[a,o]=dg(e.theme),s=(e,n,a,o,s,c,l,u=0)=>{let d=new G;d.spin([[s*.72,0],[s,o*.62],[0,o]],6,(e,a)=>{let o=K(Math.floor(e*6)+n*3);return a<.5?V(i,t,.35+o*.65):V(t,r,.35+o*.65)},{glow:u||void 0}),e.put(d,{at:[n,.1,a],rot:[c,n*40,l]})};if(e.lod)return s(n,0,0,5.5,.7,0,4),s(n,.7,.3,3.4,.5,14,-22),s(n,-.7,.2,2.9,.45,8,26),n;s(n,0,-.1,6.7,.85,-2,3),s(n,.9,.2,4.6,.62,6,-20),s(n,-.95,.1,4.9,.6,2,19),s(n,.25,.85,3.3,.5,24,-5),s(n,-.55,.9,2.3,.4,26,22),s(n,1.3,.7,2.2,.36,24,-36),s(n,.1,-1,3.9,.5,-22,6),s(n,.72,.95,1.8,.24,30,-18,1.5),s(n,-1.25,.75,1.6,.22,18,40,1.5),n.blob(1.55,a,{at:[0,.1,0],s:[1.25,.42,1.15],top:o,seed:3,floor:-.3});let c=new G;for(let e of[0,90])c.surf(8,1,(e,t)=>{let n=e*B,r=t?Math.round(e*8)%2?.08:.46:0;return[Math.cos(n)*r,Math.sin(n)*r,0]},`#ffffff`,{closed:!0,both:!0,glow:2.2,rot:[0,e,0]});let l=c.geometry(),u=n.build(),d=[[1.2,4.9,.8],[-1.3,3.6,1],[.4,6.4,.6],[1.5,2.7,1.3]].map(e=>{let t=new di(l,t_);return t.position.set(...e),t});return J(q(u,...d),e=>d.forEach((t,n)=>{let r=Math.max(0,Math.sin(e*1.7+n*1.9));t.scale.setScalar(.15+r*1.1),t.rotation.z=e*.8+n}),e.rng()*9+1)},iceberg(e){let t=new G,n=`#f6fcff`,r=e.rng()*9,i=(e,r,i,a,o,s=7)=>t.surf(s,4,(t,n)=>{let c=Math.round(t*s)%s,l=c/s*B+o,u=[1,.95,.72,.36,0][Math.round(n*4)]*(.82+.36*K(c*3+o+n*7));return[e+Math.sin(l)*i*u,a*[0,.16,.5,.82,1][Math.round(n*4)]*(n>.1&&n<1?.88+.24*K(c+n*13+o):1),r+Math.cos(l)*i*u*.86]},(e,t)=>t<.25?`#4fb3da`:t<.5?V(`#6cc6ea`,n,.1+.6*K(Math.floor(e*s)+o)):V(`#a5def5`,n,K(Math.floor(e*s)*2+o+t*5)*.8+.2),{closed:!0});return e.lod?i(0,0,3.4,5.5,r):(i(-1.2,-.6,5,9.8,1.3,9),i(3.4,.4,3.5,6.2,4.1,8),i(-4.4,1.2,2.6,4.2,7.7),i(1.4,3,2.7,2.7,2.2),i(5.6,2,1.4,1.6,9),t.surf(16,1,(e,t)=>{let n=e*B,r=(t?1:.6)*(1+.06*Math.sin(n*5));return[Math.sin(n)*7*r,t?.05:.5,Math.cos(n)*5.8*r]},`#a9e4f5`,{closed:!0,flip:!0}),t.ball(.42,`#22304a`,{at:[1.5,3.1,3.05],s:[.85,1.25,.8]}).ball(.34,`#ffffff`,{at:[1.5,3.02,3.2],s:[.8,1.2,.7]}).ball(.28,`#22304a`,{at:[1.5,3.72,3.05]}).cone(.07,.2,`#ff9a1f`,{at:[1.5,3.7,3.36],rot:[90,0,0],seg:4})),t},coral(e){let t=new G,n=e.c,r=U(n,.18);e.rng;let i=(e,a,o,s,c,l)=>{let u=[e[0]+Math.sin(o)*Math.cos(a)*s,e[1]+Math.cos(o)*s,e[2]+Math.sin(o)*Math.sin(a)*s];t.beam(e,u,c,V(dm(n,-.06,.2),n,1-l/2),{w2:c*.75,seg:5}),l===0?t.ball(c*.95,r,{at:u,detail:0}):(i(u,a+.7,o+.35,s*.72,c*.72,l-1),i(u,a+3.5,Math.max(0,o-.25)+.25,s*.75,c*.72,l-1))},a=e.lod?1:2;if(i([0,0,0],.4,.12,1.4,.3,a),i([.3,0,.3],.2,.7,1.1,.24,a),i([-.3,0,.1],3,.6,1.1,.24,a),e.lod)return t;t.spin([[.18,0],[.22,1],[1.05,1.42],[1.1,1.55],[0,1.45]],10,(e,t)=>t<.5?`#7a4fc9`:`#a77bff`,{at:[1.75,0,.7],wave:e=>1+.1*Math.sin(e*B*4)});for(let[e,n,r]of[[-1.7,.8,1.7],[-1.35,1.15,1.15],[-2.05,1.15,.9]])t.spin([[.2,0],[.26,r*.8],[.32,r],[.2,r],[.16,r*.7]],8,(e,t)=>t>.7?`#b8860b`:V(`#ffb01f`,`#ffe27a`,t*1.4),{at:[e,0,n]});return t.blob(.62,`#2fae8f`,{at:[.55,.3,1.5],s:[1,.75,1],top:`#8ff0cf`,rough:.22,seed:6,floor:-.5}),t.surf(10,1,(e,t)=>{let n=Math.round(e*10),r=e*B,i=t?n%2?.36:.14:0;return[Math.sin(r)*i,t?.04:.14,Math.cos(r)*i]},`#ff8a3a`,{closed:!0,flip:!0,at:[-.7,.05,1.75]}),t.blob(1.7,`#d8c494`,{at:[0,0,.3],s:[1.35,.14,1.05],top:`#f2e3b8`,seed:2}),t},grass(e){let t=new G,n=cg(e,e.theme===`ocean`?`#8fae4a`:`#6cbf45`),r=e.rng;for(let e=0;e<9;e++){let i=e/9*B+r(),a=.1+r()*.35,o=.55+r()*.6;t.beam([Math.cos(i)*a,0,Math.sin(i)*a],[Math.cos(i)*(a+.3),o,Math.sin(i)*(a+.3)],.08,H(n,.08),{w2:.008,seg:3,top:U(n,.14)})}return t},reeds(e){let t=new G,n=e.rng;for(let e=0;e<8;e++){let r=(n()-.5)*1.6,i=(n()-.5)*1.1,a=1.5+n()*1.1,o=(n()-.5)*.5;t.beam([r,0,i],[r+o,a,i],.05,`#5d8a3c`,{w2:.02,seg:3,top:`#9cc35e`}),e%2&&t.cyl(.075,.075,.42,`#7a4a26`,{at:[r+o,a,i],seg:5})}return t},fern(e){let t=new G,n=cg(e,`#3f9a48`);for(let r=0;r<7;r++)hg(t,1.7,.3,1,r/7*B+e.rng()*.4,[0,.1,0],H(n,.08),U(n,.12),3);return t},stump(e){let t=new G;return t.spin([[.95,0],[.7,.35],[.66,.95]],8,`#6d4a2d`,{jitter:.12,wave:(e,t)=>1+(1-t)*.14*Math.sin(e*B*4)}),t.disc(.66,`#d9b07a`,{at:[0,.95,0],rot:[-90,0,0],seg:8}).disc(.4,`#b98a55`,{at:[0,.96,0],rot:[-90,0,0],seg:8}).disc(.22,`#e3bf8c`,{at:[0,.97,0],rot:[-90,0,0],seg:8}),e.night||t.spin([[.08,0],[.07,.3],[.28,.32],[0,.52]],7,(e,t)=>t<.4?`#fff3dc`:`#e8543a`,{at:[.75,.05,.4]}),t},gumdrop(e){let t=mm[Math.floor(e.rng()*7)];return new G().spin([[1.05,0],[1.15,.3],[.95,1.1],[.55,1.65],[0,1.85]],10,(e,n)=>V(H(t,.04),V(t,`#ffffff`,.45),n+K(e*99)*.15),{jitter:.1})},obsidian(e){let t=new G,n=e.rng;for(let e=0;e<5;e++){let r=1.6+n()*3.2*(e?.7:1.2),i=.4+n()*.3,a=n()*B,o=e?.8:0,s=new G().spin([[i,0],[i*.9,r*.55],[0,r]],5,(t,n)=>K(Math.floor(t*5)+e*9)>.72&&n<.5?`#ff6a1f`:V(`#17121a`,`#5a4a63`,K(Math.floor(t*5)*3+e)));t.put(s,{at:[Math.cos(a)*o,-.1,Math.sin(a)*o],rot:[Math.sin(a)*22,0,-Math.cos(a)*22]})}return t},hoodoo(e){let t=new G,n=e.rng()*40,r=[[2.2,0],[1.7,.8],[1.25,2.4],[1.45,3.4],[1.05,4.6],[1.3,5.6],[.95,6.6],[1.9,7.3],[1.75,8.3],[.9,8.8],[0,8.9]],i=[`#a4532f`,`#c06a3d`,`#b05a35`,`#d98a55`,`#b9623a`,`#cf7c4b`,`#a4532f`,`#e39a62`,`#eab07a`,`#f0c090`];return t.spin(r,8,(e,t)=>i[Math.floor(t*10)],{jitter:.08,crisp:!0,wave:(e,t)=>.86+.28*K(Math.round(e*8)%8+n+Math.floor(t*3))})},shell(e){let t=new G,n=[`#ffd6c2`,`#ffe9b8`,`#e8d3ff`][Math.floor(e.rng()*3)];return t.surf(9,2,(e,t)=>{let n=(e-.5)*2.5,r=.55*t;return[Math.sin(n)*r,.08+.2*Math.sin(t*3)+Math.round(e*9)%2*.05*t,Math.cos(n)*r]},e=>Math.floor(e*9)%2?n:U(n,.06),{both:!0})},chocolate(e){let t=new G,n=e.rng()*40,r=new G().rbox(2.4,3.4,.5,`#5b2f1c`,{at:[0,1.4,0],top:`#7d4428`});for(let e=0;e<2;e++)for(let t=0;t<3;t++)r.taper(1,.9,.78,.68,.16,`#8a4d2e`,{at:[-.55+e*1.1,.4+t*1.05,.3],rot:[90,0,0]});return t.put(r,{rot:[-14,n,6]})},antenna(e){let t=new G,n=e.theme===`cyber`?`#22e0ff`:`#ff3d9a`;return t.beam([0,0,0],[0,6,0],.14,`#4b5580`,{w2:.05}).box(.9,.1,.1,`#6a76a8`,{at:[0,4.6,0]}).box(.6,.1,.1,`#6a76a8`,{at:[0,5.2,0]}).ball(.16,n,{at:[0,6.1,0],glow:2.5,detail:0}).box(.8,.5,.6,`#39406a`,{at:[0,.25,0]})}},t_=new en({vertexColors:!0});t_.userData.shared=!0;var n_=`#ffc83a`,r_=`#fff4df`,i_=[`#ffd9b8`,`#f2bd92`,`#c98a5e`,`#8a5a3a`];function a_(e){let t=new G,n=e.arms??0;if(e.sit)t.rbox(.42,.18,.5,e.pants,{at:[0,.6,.2],r:.05});else for(let n of[-1,1])t.beam([n*.11,0,0],[n*.1,.7,0],.1,e.pants,{seg:4}).box(.17,.09,.3,`#ffffff`,{at:[n*.11,.05,.04]});t.spin([[.21,.62],[.27,.72],[.22,1.12],[.08,1.26]],7,e.shirt,{});for(let r of[-1,1]){let i=[r*.21,1.12,0],a=n?[r*.42,1.68,.05]:[r*.34,.72,.08];t.beam(i,a,.07,e.shirt,{seg:4}).ball(.085,e.skin,{at:a,detail:0})}t.sphere(.28,e.skin,{at:[0,1.48,0],seg:7}),t.spin([[.3,-.03],[.31,.08],[.2,.26],[0,.32]],8,e.hat??e.hair,{at:[0,1.5,-.04],rot:[-14,0,0]}),e.hat&&t.box(.36,.04,.22,e.hat,{at:[0,1.6,.3],rot:[8,0,0]});for(let e of[-1,1])t.box(.04,.08,.02,`#2a2038`,{at:[e*.1,1.48,.275]});n&&t.box(.12,.07,.02,`#b8323a`,{at:[0,1.36,.255]});let r=(e.h??1.75)/1.8,i=new G;return i.put(t,{s:r}),i}function o_(e,t,n,r=0){let i=new G;i.beam([0,0,0],[0,.55,0],.27,e,{w2:.2}).box(.42,.15,.5,`#3a4a7a`,{at:[0,.05,.2]}).add(new pn(.26,0),n,{at:[0,.8,.02]}).cone(.3,.34,t,{at:[0,.98,-.05],seg:5});for(let e of[-1,1])i.beam([e*.2,.5,0],r?[e*.38,1.05,.05]:[e*.24,.3,.35],.07,n,{seg:3});return i}var s_=(e,t=1)=>a_({shirt:mm[Math.floor(e()*7)],pants:[`#2f4a7a`,`#5b4a3c`,`#3a3f58`,`#8a92a8`][Math.floor(e()*4)],hair:[`#2a1f1a`,`#4a3020`,`#7a4a24`,`#1f1a24`][Math.floor(e()*4)],skin:i_[Math.floor(e()*3)],arms:t,hat:e()<.3?mm[Math.floor(e()*7)]:void 0,h:1.25+e()*.55});function c_(e,t,n,r,i,a,o,s={}){let c=i*2,l=s.tip??.15,u=s.curve??.35,d=[0,.33,.66,1].map(e=>[W(t,l,e),n+r*e**+(1+u)]);e.spin(d,c,e=>Math.floor(e*i)%2?a:o,{crisp:!0,both:!1});let f=s.drop??.7;e.surf(i*4,1,(e,r)=>{let a=Math.round(e*i*4)%4,o=e*B,s=r?0:[0,.8,1,.8][a]*f+.05;return[Math.sin(o)*t*1.005,n-s,Math.cos(o)*t*1.005]},e=>Math.floor(e*i)%2?o:a,{closed:!0,both:!0,crisp:!0}),e.spin([[l,n+r*.98],[t*.96,n-.02]],i,H(a,.12),{crisp:!0})}var l_=(e,t=.45,n=5)=>Array.from({length:n*2},(r,i)=>{let a=i/(n*2)*B+Math.PI/2,o=i%2?e*t:e;return[Math.cos(a)*o,Math.sin(a)*o]}),u_=(e,t,n,r=2)=>{let i=Math.floor(n*r)%2==0;e.visible=i,t.visible=!i},d_=(e,t,n,r,i,a,o,s,c=s)=>{let l=e=>W(r,i,e)/2,u=e=>W(t,n,e),d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[r,i]of d)e.beam([r*l(0),t,i*l(0)],[r*l(1),n,i*l(1)],o,s,{w2:o});for(let t=0;t<a;t++)for(let n=0;n<4;n++){let r=d[n],i=d[(n+1)%4],s=t/a,f=(t+1)/a,p=t%2;e.beam([(p?i:r)[0]*l(s),u(s),(p?i:r)[1]*l(s)],[(p?r:i)[0]*l(f),u(f),(p?r:i)[1]*l(f)],o*.55,c),e.beam([r[0]*l(f),u(f),r[1]*l(f)],[i[0]*l(f),u(f),i[1]*l(f)],o*.5,c)}},f_=new _n,p_={ferris:function(e){let t=15.4,n=20.4,r=new G,i=e.c,a=`#f7f4ff`;for(let e of[-3.1,3.1])for(let t of[-1,1])r.beam([t*8.6,.3,e*1.25],[t*.5,n,e*.72],.52,a,{w2:.34});for(let e of[-1,1])for(let[t,n]of[[6,.72],[12,.43]])r.beam([e*8.6*n,t,3.1*1.05],[e*8.6*n,t,-3.1*1.05],.2,a);for(let e of[-3.3,3.3])r.beam([-6.2,6,e*1.08],[6.2,6,e*1.08],.2,a);r.rbox(20,.7,8,dm(i,-.12),{at:[0,.35,0],r:.2,top:i}).rbox(12,.5,5.4,r_,{at:[0,.95,0],r:.15});for(let e=0;e<4;e++)r.box(3.2,.24,.5,`#d9d3ea`,{at:[0,.12+e*.24,5.2-e*.45]});r.rbox(2.6,2.6,2.4,r_,{at:[7,2,2.2],r:.12}).quad(1.7,1,`#5a86b8`,{at:[7,2.2,3.42],top:`#a7d4ef`});let o=new G;c_(o,2.1,3.3,1.5,8,i,`#ffffff`,{drop:.4}),r.put(o,{at:[7,0,2.2]}),r.cyl(.55,.55,5,`#8a93ad`,{at:[0,n,0],rot:[90,0,0],seg:10});let s=new G,c=new G,l=new G;for(let e of[-1.7,1.7]){s.torus(t,.2,i,{at:[0,0,e],seg:48,tubeSeg:4}).torus(t*.62,.13,a,{at:[0,0,e],seg:24,tubeSeg:3});for(let n=0;n<16;n++){let r=n/16*B,o=(n+.5)/16*B;s.beam([0,0,e*1.2],[Math.cos(r)*t,Math.sin(r)*t,e],.1,a),s.beam([Math.cos(r)*t*.62,Math.sin(r)*t*.62,e],[Math.cos(o)*t,Math.sin(o)*t,e],.07,U(i,.12)),s.beam([Math.cos(o)*t,Math.sin(o)*t,e],[Math.cos(r+B/16)*t*.62,Math.sin(r+B/16)*t*.62,e],.07,U(i,.12))}for(let n=0;n<48;n++){let r=n/48*B;(n%2?c:l).bulb(.17,n%2?`#ffe9a0`:`#ff8ad0`,[Math.cos(r)*t,Math.sin(r)*t,e*1.14],2.2)}for(let t=0;t<16;t++)for(let n of[3.6,6,8.2]){let r=t/16*B;(t%2?c:l).bulb(.13,mm[t%7],[Math.cos(r)*n,Math.sin(r)*n,e*1.22],2)}}for(let e=0;e<16;e++){let n=e/16*B;s.beam([Math.cos(n)*t,Math.sin(n)*t,-1.7],[Math.cos(n)*t,Math.sin(n)*t,1.7],.11,a)}for(let e of[-1,1])s.cyl(1.5,1.5,.3,i,{at:[0,0,2.25*e],rot:[90,0,0],seg:16}).extrude(l_(1.25),.2,n_,{at:[0,0,2.45*e]});let u=new G;u.spin([[.75,-2.5],[1.12,-2.25],[1.15,-1.75]],8,`#ffffff`,{crisp:!0}).spin([[1.02,-1.75],[1.02,-1.05]],8,e=>Math.floor(e*8)%2?`#7fa9c9`:`#5f8bb0`,{crisp:!0}).spin([[1.2,-1.08],[1.05,-.8],[0,-.45]],8,e=>Math.floor(e*8)%2?`#ffffff`:`#ececec`,{crisp:!0}),u.beam([0,-.5,0],[0,0,0],.07,`#dddddd`).beam([0,0,-1.7],[0,0,1.7],.05,`#dddddd`);let d=tg(u.geometry(),16,{colors:pm,bound:[0,n,0,18.4]}),f=c.build(),p=l.build(),m=rg(q(s.build({ao:0}),f,p),0,n,0);return J(q(r.build(),m,d),e=>{let r=-e*.12;m.rotation.z=r,u_(f,p,e,1.6);for(let i=0;i<16;i++){let a=r+i/16*B;eg(d,i,Math.cos(a)*t,n+Math.sin(a)*t,0,0,0,Math.sin(e*1.1+i*2)*.05)}d.instanceMatrix.needsUpdate=!0},e.rng()*20)},carousel:function(e){let t=new G,n=new G,r=new G,i=new G;t.spin([[7,0],[7,.45],[6.7,.6],[6.7,.8],[0,.82]],28,(e,t)=>t<.3?`#d8456a`:t<.7?n_:Math.floor(e*28)%2?`#e7d2b0`:`#d6b98e`,{crisp:!0}),n.spin([[1.7,.8],[1.9,1.1],[1.55,1.4],[1.55,5.6],[2.3,6.1]],12,(e,t)=>t<.4?n_:Math.floor(e*12)%2?`#8fd0ea`:`#fff4df`,{crisp:!0}),c_(n,6.9,6.7,2.5,14,`#e8456a`,r_,{drop:.6}),n.spin([[6.95,6.2],[7.05,6.7],[6.9,6.85]],28,n_,{crisp:!0}),n.ring(14,(e,t,n,a)=>{(t%2?r:i).bulb(.17,`#fff0b8`,[n(7.1),6.55,a(7.1)],2.4)}),n.ring(28,(e,t,n,a)=>{t%2!=0&&(t%4==1?r:i).bulb(.12,`#ffb5d8`,[n(1.62),2.1+t%3*1.2,a(1.62)],2)}),n.ball(.42,n_,{at:[0,9.35,0]}).cone(.18,.9,n_,{at:[0,9.8,0],seg:6});let a=tg(function(){let e=new G,t=`#fffaf2`;e.loft([{at:[-.85,.05,0],r:[.12,.1]},{at:[-.6,.08,0],r:[.34,.26]},{at:[0,0,0],r:[.33,.27]},{at:[.5,.08,0],r:[.36,.25]},{at:[.8,.55,0],r:[.24,.15]},{at:[.95,.95,0],r:[.17,.12]},{at:[1.3,.8,0],r:[.12,.09]},{at:[1.46,.7,0],r:[.02,.02]}],7,t),e.loft([{at:[.55,.72,0],r:.05},{at:[.72,1.05,0],r:[.1,.05]},{at:[.95,1.2,0],r:.03}],4,`#e8a83a`).loft([{at:[-.82,.12,0],r:.05},{at:[-1.15,-.05,0],r:.11},{at:[-1.2,-.55,0],r:.02}],4,`#e8a83a`);for(let[n,r,i]of[[.55,.42,.35],[.45,.1,-.12],[-.5,-.42,.1],[-.6,-.1,-.35]])for(let a of[i>0?.14:-.14])e.beam([n,-.2,a],[n+r,-.55,a],.08,t).beam([n+r,-.55,a],[n+r-Math.sign(r)*.25,-.88,a],.06,`#d9c9b8`);return e.rbox(.62,.14,.6,`#dddddd`,{at:[-.05,.33,0],r:.05}).beam([0,-1.7,0],[0,2.4,0],.05,n_,{seg:5}),e}().geometry(),10,{colors:[`#ffffff`,`#ffd0dc`,`#cfe6ff`,`#fff0b8`,`#d8c8ff`],bound:[0,3.4,0,8]}),o=r.build(),s=i.build(),c=q(n.build({ao:0}),o,s,a),l=rg(lh(1.2,.7,`#e8456a`,{taper:1}),0,10.3,0);return J(q(t.build(),c,l),e=>{c.rotation.y=e*.45,u_(o,s,e,3);for(let t=0;t<10;t++){let n=t/10*B,r=t%2?5.6:3.9;eg(a,t,Math.sin(n)*r,2.75+Math.sin(e*2+t*2.2)*.45,Math.cos(n)*r,0,n,0,.98)}a.instanceMatrix.needsUpdate=!0},e.rng()*9)},droptower:function(e){let t=new G,n=new G,r=new G;t.rbox(7,.8,7,`#4a4f7a`,{at:[0,.4,0],r:.2,top:`#6a70a4`}).taper(4.6,4.6,3.2,3.2,2,`#ff4d6d`,{at:[0,1.8,0],top:`#ff8a5a`}),d_(t,2.6,40,2.1,2.1,14,.2,`#f4f4ff`,`#ff4d6d`),t.rbox(4.4,2,4.4,`#2f3568`,{at:[0,40.8,0],r:.3,top:`#4a53a0`}),c_(t,2.9,41.8,2.2,8,`#ff4d6d`,n_,{drop:.45}),t.ball(.4,`#ff3030`,{at:[0,44.3,0],glow:3}),t.extrude(l_(1),.2,n_,{at:[0,40.8,2.3]}).extrude(l_(1),.2,n_,{at:[0,40.8,-2.3]});for(let e=0;e<18;e++)for(let[t,i]of[[1.25,1.25],[-1.25,1.25]])(e%2?n:r).bulb(.17,e%2?`#7fe7ff`:`#ff9ad8`,[t,3.5+e*2,i],2.4);let i=new G;i.spin([[1.7,0],[2.5,0],[2.5,.4],[1.7,.4]],16,`#ffb01f`,{crisp:!0}).spin([[1.75,.4],[1.75,2]],16,e=>Math.floor(e*16)%2?`#ffd84a`:`#ff8a1f`,{crisp:!0}),i.ring(12,(e,t,n,r)=>{let a=new G;a.rbox(.66,1.3,.24,`#2f3568`,{at:[0,.95,0],r:.06}).box(.6,.16,.55,`#2f3568`,{at:[0,.35,.25]}).ball(.2,i_[t%3],{at:[0,1.45,.24],detail:0}).box(.38,.55,.26,mm[t%7],{at:[0,.95,.24]}).beam([-.12,.3,.5],[-.12,-.35,.55],.07,`#3a4a7a`).beam([.12,.3,.5],[.12,-.35,.55],.07,`#3a4a7a`).torus(.27,.05,`#ff3b30`,{at:[0,1,.42],seg:8,tubeSeg:3,arc:180,rot:[0,0,180]}),i.put(a,{at:[n(1.95),.3,r(1.95)],rot:[0,e*180/Math.PI,0]})});let a=n.build(),o=r.build(),s=i.build({ao:0});return J(q(t.build(),a,o,s),e=>{let t=e%14;u_(a,o,e,3);let n=t<8?W(3.4,36.4,t/8):t<9.6?36.4:t<11.5?Math.max(5,36.4-9.8*(t-9.6)**2):W(5,3.4,Math.min(1,t-11.5));s.position.y=n,s.rotation.y=0},4+e.rng()*5)},swing:function(e){let t=new G,n=new G,r=new G,i=new G;t.spin([[4.2,0],[4.2,.5],[3.9,.7],[0,.72]],20,(e,t)=>t<.4?`#7a4dff`:`#d8ccff`,{crisp:!0}).spin([[1.6,.7],[1.3,1.6],[.9,2.2],[.9,11]],12,(e,t)=>t<.6?n_:Math.floor(e*12)%2?`#8f6bff`:r_,{crisp:!0}),t.ring(6,(e,n,r,i)=>{t.quad(.8,1.6,`#bfe9ff`,{at:[r(1.05),4.4,i(1.05)],rot:[0,e*180/Math.PI,0]})}),c_(n,5.6,0,2.4,14,`#8f6bff`,r_,{drop:.7}),n.spin([[5.7,-.5],[5.85,.05],[5.65,.2]],28,n_,{crisp:!0}).spin([[.9,-3],[2.4,-.4],[5.5,-.35]],14,e=>Math.floor(e*14)%2?`#ffb01f`:`#ff7ab8`,{crisp:!0}),n.ball(.5,n_,{at:[0,2.7,0]}).cone(.2,1,n_,{at:[0,3.4,0],seg:6}),n.ring(28,(e,t,n,a)=>{(t%2?r:i).bulb(.15,t%2?`#fff0b8`:`#9fe8ff`,[n(5.9),-.1,a(5.9)],2.4)});let a=new G;for(let e of[-1,1])a.beam([e*.25,0,0],[e*.3,-5.2,.1],.025,`#aab2c4`,{seg:3});a.box(.72,.12,.6,`#ffffff`,{at:[0,-5.9,.12]}).box(.72,.6,.08,`#ffffff`,{at:[0,-5.55,-.18]}).put(o_(`#ffffff`,`#4a3020`,i_[0],1),{at:[0,-5.8,.05]});let o=tg(a.geometry(),14,{colors:mm,bound:[0,8,0,11]}),s=r.build(),c=i.build(),l=rg(q(n.build({ao:0}),s,c),0,11.6,0),u=q(l,o);return u.position.y=0,J(q(t.build(),u),e=>{let t=e*1.1,n=.72+Math.sin(e*.5)*.06;l.rotation.set(Math.sin(e*.7)*.06,t,Math.cos(e*.7)*.06,`ZXY`),u_(s,c,e,3);for(let r=0;r<14;r++){let i=t+r/14*B;f_.position.set(Math.sin(i)*5.2,11.1+Math.sin(i-e*.7)*.3,Math.cos(i)*5.2),f_.rotation.set(-n,i,0,`YXZ`),f_.scale.setScalar(.72),f_.updateMatrix(),o.setMatrixAt(r,f_.matrix)}o.instanceMatrix.needsUpdate=!0},e.rng()*9)},pirate:function(e){let t=new G,n=`#e8333f`,r=11.6;t.rbox(17,.7,6,`#8a5f3a`,{at:[0,.35,0],r:.2,top:`#c79a68`});for(let e=0;e<9;e++)t.box(.07,.02,5.7,`#8a5f3a`,{at:[-7.2+e*1.8,.71,0]});for(let e of[-2.7,2.7])for(let r of[-1,1])t.beam([r*5.4,.6,e],[0,11.9,e*.9],.36,n,{w2:.28});for(let e of[-2.6,2.6])t.beam([-2.7,6,e],[2.7,6,e],.18,n_).cyl(.75,.75,.35,n_,{at:[0,r,e],rot:[90,0,0],seg:12}).extrude(l_(.55),.1,n,{at:[0,r,e+Math.sign(e)*.22]});t.beam([0,r,-2.6],[0,r,2.6],.22,`#c9d3de`,{seg:8});for(let e=0;e<9;e++)for(let n of[-1,1])t.bulb(.14,e%2?`#fff0b8`:`#ff9ad8`,[n*5.4*(1-e/9),.9+e/9*11,2.95-e/9*.27],2.2);let i=new G,a=`#9a5a2c`,o=(e,t,n=1)=>{let r=t*2-1,i=Math.abs(r)**2.4*2.6,a=1.55*(1-Math.abs(r)**3)**.6+.06,o=Math.PI*(e+1);return[r*7.4*(1-.06*Math.sin(o)*-1),-8.4+i+Math.sin(o)*1.75*n*(1-Math.abs(r)*.25),-Math.cos(o)*a*n]};i.surf(8,14,(e,t)=>o(e,t),e=>e<.13||e>.87?n_:e<.38||e>.62?Math.floor(e*8)%2?a:H(a,.05):n,{crisp:!0,flip:!1}),i.surf(6,14,(e,t)=>{let n=o(e,t,.86);return n[1]=Math.max(n[1],-9.05+Math.abs(t*2-1)**2.4*2.6),n},H(a,.14),{crisp:!0,flip:!0});for(let e=-3;e<=3;e++){if(!e)continue;let t=-9+Math.abs(e/3.9)**2.4*2.6;i.box(.16,.7,2.2,`#ffcf6a`,{at:[e*1.55+.35*Math.sign(e),t+.55,0]});for(let n of[-.6,.55])i.put(o_(mm[(e+9+(n>0?3:0))%7],K(e+n)>.5?`#2a1f1a`:`#7a4a24`,i_[(e+6)%3],1),{at:[e*1.55,t+.3,n],rot:[0,e>0?-90:90,0]})}for(let e of[-1,1]){let t=new G;t.loft([{at:[6.9,-6.3,0],r:.34},{at:[7.9,-5.2,0],r:.3},{at:[7.7,-4.2,0],r:.27},{at:[8.2,-3.6,0],r:[.36,.3]},{at:[8.85,-3.75,0],r:[.16,.2]},{at:[9,-3.8,0],r:.02}],7,e=>e>.35&&e<.65?`#ffe9a8`:n_).cone(.12,.6,n,{at:[7.95,-3.05,.15],rot:[0,0,30],seg:4}).cone(.12,.6,n,{at:[7.95,-3.05,-.15],rot:[0,0,30],seg:4});for(let e of[-1,1])t.ball(.09,`#2a1a30`,{at:[8.35,-3.45,.27*e],detail:0});i.put(t,{s:[e,1,1]})}for(let e of[-1.5,1.5])for(let t of[-1,1])i.beam([t*3.6,-7.7,e],[0,0,e*1.2],.17,`#f4f4ff`,{w2:.22});i.beam([-2.2,-4.7,1.45],[2.2,-4.7,1.45],.12,n_).beam([-2.2,-4.7,-1.45],[2.2,-4.7,-1.45],.12,n_);let s=rg(i.build({ao:0}),0,r,0);return J(q(t.build(),s),e=>{s.rotation.z=Math.sin(e*1.15)*.92},.35+e.rng()*4)},teacups:function(e){let t=new G,n=new G,r=new G;t.spin([[7,0],[7,.4],[6.7,.55],[6.7,.6]],32,(e,t)=>t<.4?`#ff8fb8`:r_,{crisp:!0});let i=new G().spin([[6.6,0],[4.6,.02],[2.2,.04],[0,.05]],24,(e,t)=>{let n=Math.floor(e*24)%2;return t<.33?n?`#ffd3e2`:`#fff7ec`:t<.66?n?`#fff7ec`:`#bfe9dc`:`#ffe7a8`},{crisp:!0,at:[0,.6,0]});n.spin([[.7,0],[1.25,.5],[1.35,1.1],[1.05,1.7],[.62,1.95]],14,`#fff7f0`,{smooth:!0}).spin([[1.36,.92],[1.38,1.1],[1.33,1.28]],14,`#ff8fb8`,{smooth:!0}).spin([[.7,1.92],[.62,2.15],[.25,2.4],[0,2.42]],12,`#ff8fb8`,{smooth:!0}).ball(.2,n_,{at:[0,2.6,0]}).tube([[1.1,.7,0],[1.75,.95,0],[2,1.7,0]],.2,`#fff7f0`,{seg:6}).torus(.52,.11,n_,{at:[-1.4,1.05,0],seg:12,tubeSeg:5}),n.beam([0,2.6,0],[0,3.1,0],.08,n_),r.spin([[1.25,0],[1.3,.12],[.55,.16],[.6,.2],[1.02,.55],[1.16,1.2]],14,(e,t)=>`#ffffff`,{crisp:!0}).spin([[1.17,.78],[1.19,.98]],14,`#fff3b0`,{crisp:!0}).spin([[1.16,1.2],[1.05,1.2],[.85,.7],[0,.6]],14,`#d8cfd8`,{crisp:!0}).torus(.32,.08,`#ffffff`,{at:[1.38,.72,0],seg:10,tubeSeg:4}).cyl(.3,.3,.06,`#ffe08a`,{at:[0,1.15,0],seg:10}).beam([0,.6,0],[0,1.15,0],.06,`#e8d8a0`);for(let e=0;e<2;e++)r.put(o_(e?`#ffffff`:`#ffe9b0`,e?`#7a5a40`:`#3a2f2a`,`#fff0e0`,e),{at:[0,.72,e?.6:-.6],rot:[0,e?180:0,0]});let a=tg(r.geometry(),6,{colors:[`#ff9ec4`,`#8fd8f2`,`#ffe07a`,`#a5e8b5`,`#d0b4ff`,`#ffb98a`],bound:[0,1.5,0,7.5]}),o=q(i.put(n,{at:[0,.65,0],s:.92}).build({ao:0}),a);return J(q(t.build(),o),e=>{o.rotation.y=e*.5;for(let t=0;t<6;t++){let n=t/6*B;eg(a,t,Math.sin(n)*4.7,.62,Math.cos(n)*4.7,0,-e*(1.6+t%3*.5)+t,0,1.18)}a.instanceMatrix.needsUpdate=!0},e.rng()*9)},tent(e){let t=new G,n=e.c,r=`#fff6e8`;t.spin([[7.7,0],[7.5,4.4]],32,e=>Math.floor(e*16)%2?n:r,{crisp:!0}),c_(t,7.95,4.6,5.6,16,n,r,{drop:.8,curve:.5,tip:1.7}),t.spin([[1.7,10],[1.75,11],[1.95,11.05]],16,n_,{crisp:!0}).spin([[2.05,11],[.95,11.8],[.06,13]],16,e=>Math.floor(e*8)%2?n:r,{crisp:!0}).ball(.24,n_,{at:[0,13.05,0]}),t.extrude([[-1.9,0],[-1.9,2.4],[-1.2,3.6],[0,4.1],[1.2,3.6],[1.9,2.4],[1.9,0]],.5,n_,{at:[0,0,7.75]}).extrude([[-1.55,0],[-1.55,2.3],[-1,3.3],[0,3.7],[1,3.3],[1.55,2.3],[1.55,0]],.1,`#ffb347`,{at:[0,0,8.02],glow:1.15,top:`#7a2a1a`});for(let e of[-1,1])t.surf(4,3,(t,n)=>[e*(.55+t*1.05+(1-n)*0+n*-.35*(1-t)),n*3.3*(1-(1-t)*.02),8.15+Math.round(t*4)%2*.12],e=>Math.floor(e*4)%2?n:H(n,.08),{both:!0});t.extrude(l_(.75),.2,`#ffe14d`,{at:[0,4.95,8.05],glow:1.4}),t.ring(16,(e,n,r,i)=>{t.bulb(.17,n%2?`#fff0b8`:`#ffd0e8`,[r(8.1),4.62,i(8.1)],2),(Math.abs(Math.sin(e))>.3||Math.cos(e)<0)&&t.beam([r(7.8),3.9,i(7.8)],[r(9),0,i(9)],.05,`#8a6a4a`,{seg:3})});for(let[e,n]of[[.9,8.6],[-.9,8.6],[2.3,8.6],[-2.3,8.6]]){let r=Math.sin(e)*4.6,i=Math.cos(e)*4.6;t.beam([r,n-1.4,i],[r,n+.9,i],.06,n_).extrude([[0,0],[1.1,-.3],[0,-.6]],.05,mm[Math.round(e*3+9)%7],{at:[r,n+.9,i]})}return t},stall(e){let t=new G,n=e.c,r=`#fff8ea`;t.rbox(4.6,.2,3.6,`#b58a5a`,{at:[0,.1,0],r:.05}),t.box(4.2,1.15,.24,r,{at:[0,.75,1.35]}).rbox(4.6,.16,.7,`#9a6a3a`,{at:[0,1.38,1.45],r:.05,top:`#c08a50`}).box(4.2,3,.2,V(n,r,.6),{at:[0,1.6,-1.3]});for(let e of[-1,1])t.box(.2,3,2.7,r,{at:[e*2.05,1.6,0]});for(let e=0;e<7;e++)t.box(.3,.95,.03,n,{at:[-1.8+e*.6,.72,1.49]});t.surf(10,1,(e,t)=>[-2.6+e*5.2,3.85-(1-t)*.95,2.15-t*2.2],e=>Math.floor(e*10)%2?n:r,{crisp:!0,both:!0}).surf(30,1,(e,t)=>{let n=Math.round(e*10*3)%3;return[-2.6+e*5.2,2.9-(t?0:n?.42:.14),2.16]},e=>Math.floor(e*10)%2?r:n,{crisp:!0,both:!0}),t.box(4.5,.14,2.5,H(n),{at:[0,3.2,-.2]}),t.box(3.9,.08,.4,`#9a6a3a`,{at:[0,2.2,-1]});for(let e=0;e<6;e++)t.rbox(.42,.5,.3,mm[e],{at:[-1.6+e*.64,2.5,-1],r:.08});t.put(a_({shirt:n,pants:`#3a3f58`,hair:`#4a3020`,skin:i_[0],arms:0,hat:r,h:1.8}),{at:[.5,.2,.3]});for(let[e,n]of[[-1.7,1],[-1.25,.8],[1.6,.9]])t.cyl(.19,.13,.42*n,`#ffffff`,{at:[e,1.46+.21*n,1.5],seg:8}),t.blob(.23,`#ffe9a0`,{at:[e,1.5+.46*n,1.5],top:`#fff8d8`,seed:e,rough:.25,detail:1});for(let e=0;e<6;e++)t.bulb(.09,`#ffe6a0`,[-2.1+e*.84,2.98,1.9],2);t.spin([[.42,3.55],[.68,4.45]],10,e=>Math.floor(e*10)%2?`#e8332a`:`#ffffff`,{crisp:!0});for(let[e,n,r,i]of[[0,4.6,0,.42],[.36,4.55,.16,.3],[-.36,4.55,.1,.32],[.02,4.55,.36,.3],[0,4.58,-.34,.28]])t.blob(i,`#ffd95a`,{at:[e,n,r],top:`#fff6d0`,rough:.3,seed:e*9+i});return t},icecream(e){let t=new G,n=`#e2a35a`,r=e.theme===`candy`?`#ffb5d6`:`#fff3e2`;t.surf(20,7,(e,t)=>{let n=W(1.35,2.35,t),r=e*B;return[Math.sin(r)*n,t*4.1,Math.cos(r)*n]},(e,t)=>(Math.floor(e*20)+Math.floor(t*7))%2?n:H(n,.08),{closed:!0,crisp:!0}),t.spin([[1.7,0],[1.75,.3],[1.4,.34]],16,`#c8372d`,{crisp:!0}).spin([[2.35,4],[2.62,4.15],[2.55,4.5],[2.3,4.55]],20,`#ffd9a0`,{crisp:!0}),t.rbox(1.9,1.5,.5,`#7a4a26`,{at:[0,2.15,1.72],r:.08}).quad(1.6,1.2,`#ffdf9a`,{at:[0,2.15,1.99],glow:1.15,top:`#ffb55a`}).rbox(2.2,.12,.7,r_,{at:[0,1.42,2.1],r:.04}).put(a_({shirt:`#ff8fb8`,pants:`#ffffff`,hair:`#4a3020`,skin:i_[0],arms:0,hat:`#ffffff`,h:1.5}),{at:[.25,1.05,1.86],s:[.95,.95,.35]}),t.surf(8,1,(e,t)=>[-1.2+e*2.4,3.2-(1-t)*.4,2.75-t*.75],e=>Math.floor(e*8)%2?`#ff8fb8`:`#ffffff`,{crisp:!0,both:!0});let i=[];for(let e=0;e<=72;e++){let t=e/72,n=t*B*3.6,r=1.62*(1-t)**.85;i.push([Math.sin(n)*r,4.75+t*3.1,Math.cos(n)*r])}t.loft(i.map((e,t)=>({at:e,r:W(.86,.1,(t/72)**1.3)})),8,(e,t)=>V(dm(r,-.05,.05),`#ffffff`,t),{smooth:!0}),t.sphere(1.6,r,{at:[0,5,0],s:[1,.7,1],seg:12,smooth:!0}),t.cone(.3,.9,r,{at:[.05,8.1,0],rot:[0,0,-12],seg:8,smooth:!0}).ball(.36,`#e8232f`,{at:[.55,7.5,.55],top:`#ff7a7a`,smooth:!0,detail:2}).tube([[.55,7.8,.55],[.7,8.2,.5],[1,8.4,.45]],.035,`#4a7a2f`,{seg:4,radial:3}),t.cyl(.16,.16,2.4,`#8a5028`,{at:[-.95,7.2,.35],rot:[0,0,24],seg:6});for(let e=0;e<16;e++){let n=e*2.4,r=4.9+e/16*2,i=2.35-(r-4.9)*.8;t.box(.09,.32,.09,mm[e%7],{at:[Math.sin(n)*i,r,Math.cos(n)*i],rot:[e*50,e*80,40]})}return t},fountain(e){let t=new G,n=`#dfe3ea`,r=`#b3bccb`;t.spin([[5,0],[5,.7],[4.85,.95],[4.5,.95],[4.45,.3]],24,(e,t)=>t<.25&&Math.floor(e*24)%2?r:n,{crisp:!0});let i=(e,n)=>t.spin([[e,n],[0,n+.04]],20,e=>Math.floor(e*20)%2?`#4fb8e8`:`#6fcdf2`,{smooth:!0});i(4.5,.7),t.spin([[1,.3],[.7,1.2],[.5,2],[.8,2.6],[2.3,3],[2.4,3.25],[2.15,3.25],[2,3.05]],18,(e,t)=>t>.6?n:r,{crisp:!0}),i(2.15,3.15),t.spin([[.5,3.1],[.3,3.8],[.35,4.4],[1.15,4.7],[1.2,4.88],[1.05,4.88]],14,n,{crisp:!0}),i(1.08,4.82),t.spin([[.3,4.8],[.2,5.2],[.32,5.5],[0,5.8]],10,n_,{crisp:!0});for(let[e,n,r]of[[2.36,3.2,.75],[1.18,4.85,3.2]])t.surf(20,3,(t,i)=>{let a=t*B,o=e+Math.sin((1-i)*1.5)*.32*(Math.round(t*20)%2?1:.75);return[Math.sin(a)*o,W(r,n,i),Math.cos(a)*o]},`#cdf0ff`,{closed:!0,clear:!0,smooth:!0});let a=tg(new G().ball(1,`#e8faff`,{detail:0,glow:1}).geometry(),72,{mat:gp.glow,bound:[0,4,0,6],shadow:!1});return J(q(t.build(),a),e=>{for(let t=0;t<72;t++){let n=(e*.8+K(t))%1;if(t<48){let e=Math.floor(t/4)/12*B,r=W(4.1,1.9,n);eg(a,t,Math.sin(e)*r,.9+12.4*n*(1-n)+n*1.6,Math.cos(e)*r,0,0,0,.12-.04*n)}else{let e=K(t*3)*B,r=n*.8;eg(a,t,Math.sin(e)*r,5.7+5.6*n*(1-n)-n*.7,Math.cos(e)*r,0,0,0,.13-.05*n)}}a.instanceMatrix.needsUpdate=!0},e.rng()*5)},gate(e){let t=new G,n=new G,r=new G,i=`#ff4d5e`,a=`#3a6fe0`;for(let e of[-1,1]){let n=e*7.6;t.rbox(2.9,.6,2.9,`#c9c2dc`,{at:[n,.3,0],r:.12}).rbox(2.4,6.6,2.4,r_,{at:[n,3.8,0],r:.15,top:`#fff9ee`});for(let e=0;e<4;e++)t.rbox(2.46,.34,2.46,e%2?i:n_,{at:[n,1+e*1.75,0],r:.08});t.quad(.9,1.5,`#5a86c8`,{at:[n,4.55,1.22],top:`#bfe4ff`}).disc(.45,`#5a86c8`,{at:[n,5.3,1.215],seg:12}),t.rbox(3,.4,3,n_,{at:[n,7.2,0],r:.1}),t.spin([[1.95,7.35],[1.1,8.7],[.5,10],[0,11.3]],12,e=>Math.floor(e*12)%2?a:U(a,.1),{crisp:!0,at:[n,0,0]})}return function(e,t,n,r,i,a){let o=(e,t,n,r,i)=>Array.from({length:i+1},(a,o)=>{let s=W(n,r,o/i);return[Math.cos(s)*e,t+Math.sin(s)*e]}),s=Math.PI*.18,c=Math.PI*.82,l=[...o(8.6,1.5,s,c,18),...o(6.7,1.5,c,s,18)];e.extrude(l,.9,i,{top:U(i,.1)});for(let r of[8.6,6.7]){let i=o(r,1.5,s,c,18);for(let t=0;t<18;t++)e.beam([i[t][0],i[t][1],0],[i[t+1][0],i[t+1][1],0],.36,n_);for(let e=0;e<=18;e++)for(let r of[.5,-.5])(e%2?t:n).bulb(.17,e%2?`#fff0b8`:`#ffb0dc`,[i[e][0],i[e][1],r],2.4)}Array.from(`ようこそ`).forEach((t,n)=>{let r=Math.PI/2+(1.5-n)*.25;for(let n of[1,-1])e.text(t,1.5,`#fff7d0`,{at:[Math.cos(r)*7.62*n,1.5+Math.sin(r)*7.62,n*.52],rot:[0,n>0?0:180,0],glow:1.35})}),e.extrude(l_(1.15),.5,`#ffe14d`,{at:[0,11,0],glow:1.3});for(let t=-3;t<=3;t++){let n=5.3-.1*(9-t*t);e.extrude([[-.42,0],[.42,0],[0,-.85]],.05,mm[t+3],{at:[t*1.25,n+1,0]})}for(let t of[-1,1])e.rbox(1,.9,1,`#e88a5a`,{at:[t*5.3,.45,.4],r:.1}).blob(.75,`#3f8a35`,{at:[t*5.3,1.35,.4],top:`#7fd05a`,seed:t+2});let u=[-1,1].map(e=>rg(lh(1.7,.9,r,{taper:1}),e*7.6,12,0));for(let t of[-1,1])e.beam([t*7.6,11.1,0],[t*7.6,12.1,0],.05,n_);let d=t.build(),f=n.build();return J(q(e.build(),d,f,...u),e=>u_(d,f,e,2.5),a.rng()*5)}(t,n,r,i,a,e)},lamp(e){let t=new G,n=e.theme===`cyber`||e.theme===`neon`?`#3a4078`:`#2f4a44`,r=e.theme===`horror`?`#a8ff9a`:e.theme===`cyber`?`#7fe9ff`:`#ffdc8a`;t.spin([[.42,0],[.4,.3],[.2,.5],[.16,.9],[.09,1.1],[.07,3.6],[.16,3.7],[.22,3.85]],8,(e,t)=>t>.8?n_:n,{crisp:!0}),t.spin([[.2,3.85],[.36,4.5]],6,r,{glow:e.night?2.6:1.7,crisp:!0}),t.ring(6,(e,r,i,a)=>{t.beam([i(.21),3.85,a(.21)],[i(.38),4.5,a(.38)],.03,n,{seg:3})}),t.spin([[.5,4.48],[.44,4.6],[.12,4.88],[0,5]],6,n,{crisp:!0}).ball(.06,n_,{at:[0,5.02,0],detail:0});for(let e of[-1,1])t.beam([0,3.25,0],[e*.42,3.25,0],.03,n,{seg:4}).blob(.2,H(mm[0],.05),{at:[e*.4,3,0],top:e>0?`#ff9ac0`:`#ffd05a`,rough:.25,seed:e+3,detail:0});return t},flag(e){let t=new G;t.spin([[.4,0],[.36,.22],[.1,.3]],8,`#c9c2dc`,{crisp:!0}).beam([0,.2,0],[0,6.7,0],.07,`#f4f1ff`,{seg:6}).ball(.17,n_,{at:[0,6.8,0]});let n=rg(lh(2,1.35,e.c,{paint:(t,n)=>Math.abs(n-.5)<.01?`#ffffff`:t<.17?U(e.c,.1):e.c}),.06,6.6,0),r=new G().extrude(l_(.36),.06,`#ffffff`,{at:[.85,5.92,0]}).build();return J(q(t.build(),n,r),e=>{r.position.z=Math.sin(2.1-e*5)*.085,r.rotation.y=0},e.rng()*9)},people(e){let t=[new G,new G,new G],n=e.rng;[-2,-1,0,1,2].forEach((e,r)=>t[r%3].put(s_(n,r%4==1?0:1),{at:[e,0,(r%2?-.45:.3)+n()*.2],rot:[0,(n()-.5)*40,0]})),t[1].beam([-1,1.1,-.4],[-.95,2,-.45],.012,`#ffffff`,{seg:3}).ball(.24,`#ff4d5e`,{at:[-.95,2.05,-.45],s:[.9,1.1,.9],top:`#ff9a9a`});let r=t.map(e=>e.build());return J(q(...r),(e,t)=>{let n=t.riding&&r[0].parent?1.5:1;r.forEach((t,r)=>{let i=Math.max(0,Math.sin(e*5.2+r*2.1));t.position.y=i*.28*n,t.rotation.z=Math.sin(e*2.6+r)*.02})},n()*6)},spotlight(e){let t=new G,n=new G,r=e.c;t.rbox(2.6,.5,2.2,`#3a3f58`,{at:[0,.25,0],r:.1,top:`#5a6188`}).cyl(.7,.9,.4,`#5a6188`,{at:[0,.65,0],seg:12});let i=new G;for(let e of[-1,1])i.beam([e*.6,.1,0],[e*1.05,.9,0],.13,`#2b2f46`).beam([e*1.05,.8,0],[e*1.05,1.35,0],.13,`#2b2f46`);n.spin([[0,-.75],[.6,-.7],[.85,-.2],[.9,.7],[1,.72],[1,.9],[.86,.9]],14,(e,t)=>t>.6?n_:`#444b70`,{crisp:!0}).spin([[.86,.82],[0,.82]],14,r,{glow:3});for(let e=0;e<3;e++)n.spin([[.92,-.05+e*.22],[.92,.03+e*.22]],14,`#2b2f46`,{});let a=rg(dh(46,.8,4.2,r,e.night?.5:.26),0,.85,0),o=rg(q(n.build({ao:0}),a),0,1.35,0),s=rg(q(i.build({ao:0}),o),0,.75,0);return J(q(t.build(),s),e=>{s.rotation.y=Math.sin(e*.4)*.9,o.rotation.x=.35+Math.sin(e*.63)*.3},e.rng()*9)},balloons(e){let t=new G,n=new G;[[0,6.2,0],[1,5.8,.3],[-1,5.75,.25],[.5,5.35,.95],[-.55,5.3,.9],[.05,4.7,.4],[1.3,4.95,-.4],[-1.35,4.9,-.45],[0,5.5,-.95],[.75,4.35,.2],[-.8,4.3,.1]].forEach((e,n)=>{let r=[...pm,`#ff7ab8`][n%8];t.spin([[.02,-.68],[.09,-.62],[.36,-.36],[.55,.02],[.5,.34],[.28,.56],[0,.62]],9,(e,t)=>V(H(r,.05),U(r,.12),t),{at:e,smooth:!0,rot:[e[2]*12,0,-e[0]*14]}),t.beam([e[0]*.98,e[1]-.66,e[2]*.98],[0,1.2,0],.012,`#ffffff`,{seg:3})}),n.rbox(.9,.7,.9,`#ff5f8f`,{at:[0,.35,0],r:.08,top:`#ff8fb8`}).box(.94,.72,.16,`#ffe14d`,{at:[0,.35,0]}).box(.16,.72,.94,`#ffe14d`,{at:[0,.35,0]});for(let e of[-1,1])n.torus(.2,.06,`#ffe14d`,{at:[e*.2,.86,0],seg:8,tubeSeg:4,rot:[0,0,e*-30]});n.beam([0,.7,0],[0,1.2,0],.02,`#ffffff`,{seg:3});let r=rg(q(rg(rg(t.build({ao:0}),0,0,0),0,-1.2,0)),0,1.2,0);return J(q(n.build(),r),e=>{r.rotation.set(Math.sin(e*.9)*.06,Math.sin(e*.35)*.3,Math.sin(e*1.2)*.075)},e.rng()*9)}},m_=`
attribute vec4 aWall; attribute vec4 aMod; attribute vec3 aGlass; attribute vec4 aOpt;
varying vec2 vWq; flat varying vec2 vWs; flat varying vec4 vWm; flat varying vec3 vWg; flat varying vec4 vWo;`,h_=`
varying vec2 vWq; flat varying vec2 vWs; flat varying vec4 vWm; flat varying vec3 vWg; flat varying vec4 vWo;
float wh(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/* share of the pixel footprint w around x that is covered by bars of half width m at every integer */
float bars(float x, float m, float w) { w = max(w, 1e-4); m = clamp(m, 1e-4, .499); float a = x - w * .5 + m, b = x + w * .5 + m, k = 2. * m; return clamp((floor(b) * k + min(fract(b), k) - floor(a) * k - min(fract(a), k)) / w, 0., 1.); }
vec3 lampC(float k, float pal) {
  if (pal > 1.5) return k < .4 ? vec3(1., .72, .36) : k < .62 ? vec3(.36, .86, 1.) : k < .82 ? vec3(1., .42, .78) : vec3(.95, .93, 1.);
  if (pal > .5) return k < .7 ? vec3(1., .74, .40) : vec3(1., .86, .62);
  return k < .42 ? vec3(1., .97, .90) : k < .72 ? vec3(1., .82, .54) : vec3(.74, .88, 1.);
}
float wFrame, wGlassK; vec3 wEmit;`,g_=`
{
  vec2 q = vWq, cell = vWm.xy, w = fwidth(q); float seed = vWs.x;
  float fx = bars(q.x, vWm.z / cell.x * .5, w.x), fy = bars(q.y, vWm.w / cell.y * .5, w.y);
  float sp = vWo.x > .5 ? bars(q.x + .5, vWm.z / cell.x * .22, w.x) : 0.;
  wFrame = 1. - (1. - fx) * (1. - fy) * (1. - sp);
  vec2 c = floor(q), f = fract(q); float hx = vWo.x > .5 ? floor(q.x * 2.) : c.x * 2.;
  float far = smoothstep(.55, 1.5, max(w.x * (vWo.x > .5 ? 1.5 : 1.), w.y)), near = 1. - smoothstep(.02, .10, max(w.x, w.y));
  // spandrel: matt panel below the glass
  float sd = vWo.y, spd = sd > 0. ? mix(smoothstep(sd + w.y * .5, sd - w.y * .5, f.y), sd, smoothstep(.4, 1., w.y)) : 0.;
  float r = wh(vec2(hx, c.y) + seed), r2 = wh(vec2(hx, c.y) * 1.7 + seed + 9.), row = wh(vec2(c.y, seed * 1.3)), blk = wh(vec2(floor(hx * .25), floor(c.y * .5)) + seed * 2.1);
  float p = vWs.y * (row > .9 ? 3.2 : .35 + 1.3 * blk), on = step(1. - min(p, .96), r);
  float lit = mix(on, min(vWs.y, .96), far) * (1. - spd);
  vec3 glass = vWg * (.72 + .56 * mix(r2, .5, far));
  // reveal: the pane sits behind its frame, so the top and one side are in shade
  float sh = smoothstep(.0, .10, (1. - f.y) - vWm.w / cell.y * .5) * smoothstep(.0, .06, f.x - vWm.z / cell.x * .5); glass *= mix(1., .5 + .5 * sh, 1. - far);
  // half-drawn blinds behind some dark panes
  float bl = step(.78, r2) * step(.45 + .4 * r, f.y) * (1. - far); glass = mix(glass, vWg * 1.5 + .05, bl * .55 * (1. - on));
  vec3 lamp = mix(lampC(wh(vec2(hx, c.y) * 2.3 + seed + 4.), vWo.z), vec3(1., .88, .72), far);
  float room = .62 + .38 * r2;
  if (near > 0. && on > .5) { // look into the room: a box 5 m deep behind the pane
    vec3 n = normalize(vNormal), up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), tx = normalize(cross(up, n)), v = normalize(-vViewPosition);
    vec3 d = vec3(dot(v, tx), dot(v, up), max(-dot(v, n), .02)); vec3 size = vec3(cell.x * 2., cell.y, 5.); vec3 o = vec3((f.x + mod(c.x, 2.)) * cell.x, f.y * cell.y, 0.);
    vec3 t = vec3(d.x > 0. ? (size.x - o.x) / max(d.x, 1e-3) : -o.x / min(d.x, -1e-3), d.y > 0. ? (size.y - o.y) / max(d.y, 1e-3) : -o.y / min(d.y, -1e-3), size.z / d.z);
    float k = min(t.x, min(t.y, t.z)); vec3 h = o + d * k; float s;
    if (k == t.z) { s = .74 + .2 * h.y / size.y; s *= mix(1., .55, step(h.y, .9 + .8 * wh(vec2(floor(h.x * 1.6), seed + c.y)))); } // back wall with furniture
    else if (k == t.y) s = d.y > 0. ? .8 + 1.5 * step(abs(h.x / size.x - .5), .13) * step(abs(fract(h.z * .4) - .5), .34) : .42; // ceiling lamps / floor
    else s = .62 - .05 * h.z;
    s *= 1. - .10 * h.z / size.z; float blind = step(.7, r2) * step(.55 - .3 * r, f.y) * (.7 + .3 * step(.5, fract(f.y * 16.))); s = mix(s, .8, blind);
    room = mix(room, s, near);
  }
  wEmit = lamp * room * lit * vWo.w * (1. - wFrame);
  vec3 solidC = diffuseColor.rgb * mix(1., .62, spd * (1. - wFrame)); wGlassK = (1. - wFrame) * (1. - spd);
  // slab edges are a touch lighter than the mullions, with a joint line
  solidC *= 1. + .10 * fy * (1. - fx);
  diffuseColor.rgb = mix(solidC, glass * (1. - .7 * lit), wGlassK);
}`,__=new ii({vertexColors:!0,roughness:.62,metalness:.05});__.userData.shared=!0,__.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>`+m_).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vWq = aWall.xy; vWs = aWall.zw; vWm = aMod; vWg = aGlass; vWo = aOpt;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>`+h_).replace(`#include <color_fragment>`,`#include <color_fragment>`+g_).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .16, wGlassK);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
 #ifdef USE_ENVMAP
 metalnessFactor = mix(metalnessFactor, .55, wGlassK);
 #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
 { vec2 pn = floor(vWq); normal = normalize(normal + (vec3(wh(pn + vWs.x), wh(pn + 5. + vWs.x), .5) - .5) * .035 * wGlassK); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance += wEmit;
 #ifndef USE_ENVMAP
 { vec3 rv = reflect(-normalize(vViewPosition), normal); totalEmissiveRadiance += mix(vec3(.05, .07, .12), vec3(.42, .58, .80), smoothstep(-.3, .7, rv.y)) * wGlassK * .22 * (1. - min(1., wEmit.r + wEmit.b)); }
 #endif`)},__.customProgramCacheKey=()=>`wall`;var e1=new O,t1=class{rng;pos=[];nor=[];col=[];wall=[];mod=[];gls=[];opt=[];constructor(e){this.rng=e}quad(e,t,n,r,i,a=e,o=t,s=r){let c=Math.hypot(t[0]-e[0],t[1]-e[1]),l=r-n,u=Math.max(1,Math.round(c/i.cell[0])),d=Math.max(1,Math.round(l/i.cell[1])),f=Math.floor(this.rng()*997),p=[[e[0],n,e[1]],[t[0],n,t[1]],[o[0],r,o[1]],[a[0],s,a[1]]],m=[[0,0],[u,0],[u,d],[0,d*(s-n)/l]],h=new L(...p[0]),g=new L(...p[1]).sub(h).cross(new L(...p[2]).sub(h)).normalize();for(let e of[0,1,2,0,2,3])this.pos.push(...p[e]),this.nor.push(g.x,g.y,g.z),e1.set(i.frame),this.col.push(e1.r,e1.g,e1.b),this.wall.push(m[e][0],m[e][1],f,i.lit),this.mod.push(c/u,l/d,i.bar[0],i.bar[1]),e1.set(i.glass),this.gls.push(e1.r,e1.g,e1.b),this.opt.push(+!!i.split,i.spandrel??0,i.palette??0,i.glow??1.25);return this}loop(e,t,n,r,i=e){return e.forEach((a,o)=>{let s=(o+1)%e.length;this.quad(a,e[s],t,n,r,i[o],i[s])}),this}box(e,t,n,r,i,a={}){let o=a.x??0,s=a.z??0,c=(e,t)=>[[o-e/2,s+t/2],[o+e/2,s+t/2],[o+e/2,s-t/2],[o-e/2,s-t/2]];return this.loop(c(e,t),n,r,i,c(a.w2??e,a.d2??t))}mesh(){let e=new o,t=(t,n,r)=>e.setAttribute(t,new st(n,r));t(`position`,this.pos,3),t(`normal`,this.nor,3),t(`color`,this.col,3),t(`aWall`,this.wall,4),t(`aMod`,this.mod,4),t(`aGlass`,this.gls,3),t(`aOpt`,this.opt,4);let n=new di(e,__);return n.name=`wall`,n.castShadow=n.receiveShadow=!0,n}},n1=`#ffc83a`,r1=`#fff4df`,i1=`#ffffff`,a1=e=>e.night?.62:e.theme===`sunset`?.45:.16,o1=e=>e.night?`#26345c`:`#5d8fbd`;function s1(e,t,n,r,i,a,o,s,c,l={}){let u=l.cx??0,d=l.cz??0,f={lit:l.lit??a1(t),glass:l.glass??o1(t),rng:t.rng,fill:l.fill,frame:l.frame,warm:l.warm,glow:l.glow};e.windows(n,a,o,c,{at:[u,i,d+r/2],ry:0,...f}).windows(r,a,s,c,{at:[u+n/2,i,d],ry:90,...f}).windows(r,a,s,c,{at:[u-n/2,i,d],ry:-90,...f}),l.back!==!1&&e.windows(n,a,o,c,{at:[u,i,d-r/2],ry:180,...f})}function c1(e,t,n,r,i,a,o){let s=new G,c=V(i,e.night?`#1a2040`:`#5a6480`,.45),l=U(c,.08),u=e.night?.42:.16,d=Math.floor(e.rng()*3),f=e.night?`#1c2748`:`#38506f`,p=(t,n,r,i,a)=>{s.box(t,i-r,n,H(c,.05),{at:[0,(r+i)/2,0],top:l});let d=(i-r)/a;for(let i=0;i<a;i++)for(let a of[0,90,180,270]){let c=a%180?n:t,l=a%180?t:n,p=a*Math.PI/180,m=(e,t)=>[Math.cos(p)*e+Math.sin(p)*(l/2+t),r+(i+.55)*d,-Math.sin(p)*e+Math.cos(p)*(l/2+t)];s.quad(c*.9,d*.52,f,{at:m(0,.05),rot:[0,a,0],top:U(f,.12)});for(let t=0;t<3;t++)e.rng()<u&&s.quad(c/3*.8*(.5+e.rng()*.5),d*.44,o[Math.floor(e.rng()*o.length)],{at:m(((t+.5)/3-.5)*c*.9,.12),rot:[0,a,0],glow:e.night?1.6:1.05})}};return d===1?(p(t,r,0,n*.7,Math.round(a*.7)),p(t*.7,r*.7,n*.7,n*.94,Math.round(a*.24)),s.box(t*.3,n*.06,r*.3,l,{at:[0,n*.97,0]})):(p(t,r,0,n*.94,a),d?s.taper(t,r,t*.2,r,n*.08,l,{at:[0,n*.98,0]}):s.box(t*1.03,n*.012,r*1.03,U(l,.1),{at:[0,n*.94,0]}).box(t*.45,n*.05,r*.4,H(c,.08),{at:[t*.12,n*.965,0]})),s}var l1=(e,t)=>({object:q(e.build(),t.mesh())}),u1={house(e){let t=new G,n=e.c,r=V(r1,n,.08),i=`#ffffff`,a=e.snow?`#f4f9ff`:n;if(e.lod){t.box(6.4,3.8,5.4,r,{at:[0,1.9,0]}).gable(7.6,3.2,6.4,a,{at:[0,3.7,0],th:.5}).extrude([[-3.2,0],[3.2,0],[0,2.7]],5.3,r,{at:[0,3.7,0]}).box(.8,2,.8,`#b9624a`,{at:[1.7,6.2,-1]});for(let n of[-1,1])t.quad(1.1,1.2,e.night?`#ffd27a`:`#6fa3cc`,{at:[n*1.8,2,2.72],glow:e.night?1.6:void 0});return t.quad(1.1,2.1,H(n,.18),{at:[0,1.05,2.72]})}t.rbox(8.6,.4,7.2,`#b9b2a8`,{at:[0,.2,0],r:.1}).box(7,3.7,5.8,r,{at:[0,2.2,0],top:`#fffaf0`}),t.extrude([[-3.5,0],[3.5,0],[0,3.1]],5.7,r,{at:[0,4,0]}).gable(8.5,3.75,7,a,{at:[0,3.75,0],th:.42});for(let e=0;e<4;e++)for(let n of[-1,1])t.box(4.4,.06,7.04,H(a,.05),{at:[n*(.55+e*1),7.36-(.55+e*1)*.882,0],rot:[0,0,-n*41.4],s:[.02,1,1]});t.gable(8.7,3.84,.3,i,{at:[0,3.72,3.5],th:.5}).gable(8.7,3.84,.3,i,{at:[0,3.72,-3.5],th:.5}),t.rbox(1.35,2.4,.2,H(n,.2),{at:[-1.7,1.6,2.95],r:.05}).quad(.7,.6,`#ffdf9a`,{at:[-1.7,2.3,3.06],glow:1.3}).ball(.08,n1,{at:[-1.25,1.5,3.1],detail:0}).gable(2.4,1,1.4,a,{at:[-1.7,3.1,3.5],th:.25});for(let e of[-1,1])t.beam([-1.7+e*.95,.3,4],[-1.7+e*.95,3.1,4],.09,i);for(let e=0;e<2;e++)t.box(2,.2,.5,`#cfc8bd`,{at:[-1.7,.3-e*.18,3.85+e*.4]});let o=(e,r,a,o,s=1.3,c=1.4,l=!0)=>{let u=new G;u.box(s+.28,c+.28,.12,i).quad(s,c,l?`#ffe09a`:`#6fa3cc`,{at:[0,0,.07],glow:l?1.25:void 0,top:l?`#ffc56a`:`#bfe1f5`}).box(.09,c,.1,i,{at:[0,0,.06]}).box(s,.09,.1,i,{at:[0,.05,.06]});for(let e of[-1,1])u.box(.42,c+.1,.08,H(n,.08),{at:[e*(s/2+.36),0,.06]});u.box(s+.3,.26,.34,`#8a5a34`,{at:[0,-c/2-.24,.2]});for(let e=0;e<4;e++)u.blob(.17,e%2?`#ff7aa8`:`#5fae45`,{at:[(e-1.5)*.36,-c/2-.05,.24],detail:0,top:e%2?`#ffb0cc`:`#8fd66a`});t.put(u,{at:[e,r,a],rot:[0,o,0]})};o(1.55,2.45,2.92,0,1.5),o(0,5.25,2.88,0,1,1.05),o(3.52,2.45,0,90,1.4,1.4,e.night),o(-3.52,2.45,0,-90,1.4,1.4,e.night),t.rbox(.95,2.4,.95,`#b9624a`,{at:[1.9,6.7,-1.3],r:.05}).rbox(1.15,.26,1.15,`#8f4634`,{at:[1.9,7.85,-1.3],r:.05}),e.snow&&t.blob(.6,i1,{at:[1.9,8,-1.3],s:[1,.35,1],detail:0});for(let e of[-1,1])for(let n=0;n<5;n++)(e>0||n<1)&&t.box(.16,.8,.07,i,{at:[e*(4.2-n*.42),.6,3.75]});return t.box(1.9,.08,.06,i,{at:[3.4,.75,3.72]}),t.blob(.7,e.snow?`#4a7a5a`:`#3f8a35`,{at:[3.6,.75,2.6],top:e.snow?i1:`#83cc5a`,seed:4}).blob(.5,`#3f8a35`,{at:[-3.9,.6,2.5],top:e.snow?i1:`#83cc5a`,seed:7}).box(.4,.42,.55,`#e8332a`,{at:[-3.6,1.25,3.75]}).beam([-3.6,0,3.75],[-3.6,1.1,3.75],.06,i),t},building(e){let t=e.c;if(e.lod)return c1(e,13,26+e.rng()*12,13,dm(t,(e.rng()-.5)*.12),9,[`#ffd27a`,`#ffe9b8`,`#ffbf6a`]);let n=new G,r=U(t,.12),i=new t1(e.rng);n.box(13.4,4.4,13.4,`#4a4456`,{at:[0,2.2,0],top:`#6a6278`});let a={frame:e.night?H(t,.1):t,glass:e.night?`#141a30`:`#2c3a4a`,cell:[2.56,2.72],bar:[.72,.95],lit:a1(e),split:!0,palette:1};i.box(12.8,12.8,4.5,28.98,a);for(let e of[-1,1])for(let i of[-1,1])n.rbox(1,25.4,1,r,{at:[e*6.2,4.4+12.3,i*6.2],r:.12,top:U(t,.2)});for(let e=0;e<9;e++)n.box(12.98,.24,12.98,r,{at:[0,4.5+e*2.72,0]});for(let t=0;t<9;t++)for(let r of[0,1,2,3]){let i=r*Math.PI/2;if(e.rng()<.55){let a=(Math.floor(e.rng()*5)-2)*2.36,o=5.05+t*2.72;n.box(1,.7,.5,`#e6e9ee`,{at:[Math.cos(i)*a+Math.sin(i)*6.62,o,-Math.sin(i)*a+Math.cos(i)*6.62],rot:[0,r*90,0],top:`#ffffff`}).disc(.25,`#7d879a`,{at:[Math.cos(i)*(a-.15)+Math.sin(i)*6.89,o,-Math.sin(i)*(a-.15)+Math.cos(i)*6.89],rot:[0,r*90,0],seg:8})}}n.rbox(13.7,.8,13.7,U(t,.2),{at:[0,29,0],r:.15}),n.quad(9.6,2.4,`#ffe3a8`,{at:[.8,1.7,6.74],glow:1.15,top:`#ffbf6a`});for(let e=0;e<5;e++)n.box(.16,2.6,.12,`#2f2a3c`,{at:[-3.9+e*2.35,1.7,6.78]});for(let e=0;e<7;e++)n.rbox(.5,.6+K(e)*.7,.3,mm[e],{at:[-3.2+e*1.3,.9,6.95],r:.08});n.surf(12,1,(e,t)=>[-5.8+e*11.6,4.1-(1-t)*.9,8.1-t*1.45],e=>Math.floor(e*12)%2?`#ff5f5f`:`#ffffff`,{crisp:!0,both:!0}),n.rbox(1.5,7.4,.5,`#ffb01f`,{at:[7.4,10.5,5.4],r:.1}).text(`ホテル`,1.35,`#ffffff`,{at:[7.4,10.5,5.67],vertical:!0,glow:1.4}),n.cyl(1.7,1.7,2.4,`#a9704a`,{at:[-3,31.6,-2.5],seg:10,top:`#c98e62`}).cone(1.95,1.2,`#7a4a30`,{at:[-3,33.4,-2.5],seg:10});for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([-3+e*1.2,29.3,-2.5+t*1.2],[-3+e*1.2,30.6,-2.5+t*1.2],.1,`#5a5266`);for(let e of[1,3.6])n.rbox(1.9,1.1,1.6,`#d7dce4`,{at:[e,29.9,-3],r:.1}).cyl(.55,.55,.1,`#5a6478`,{at:[e,30.5,-3],seg:8});n.beam([4.8,29,-4.6],[4.8,34,-4.6],.09,`#8a92a8`).bulb(.2,`#ff3b30`,[4.8,34.1,-4.6],2.6),n.rbox(8.6,3.4,.4,`#2b7bff`,{at:[.6,32,4.6],r:.1,top:`#4f9bff`}).text(`絶叫!`,2.3,`#ffe14d`,{at:[.6,32,4.83],glow:1.3});for(let e of[-2.4,3.6])n.beam([e,29,4.3],[e,30.6,4.4],.14,`#5a5266`).beam([e,29,2.6],[e,32,4.3],.1,`#5a5266`);return l1(n,i)},skyscraper(e){let t=e.c;if(e.lod){let n=13+e.rng()*4,r=60+e.rng()*34;return c1(e,n,r*.96,n,t,15,e.theme===`cyber`?[`#29e6ff`,`#ff3d9a`,`#ffe14d`,`#b0f0ff`]:[`#ffe0a0`,`#fff2cf`,`#bfe4ff`]).beam([0,r*.94,0],[0,r*1.14,0],.3,`#c9d3de`,{w2:.05})}let n=new G,r=new t1(e.rng),i=((e.o.seed??0)>>>0)%3,a=e.night,o=V(t,a?`#3a4058`:`#b9b3ac`,a?.6:.72),s=V(o,`#f4efe8`,.4),c=V(t,a?`#070a16`:`#15161f`,a?.8:.74),l=V(o,a?`#0c0f1c`:`#34343c`,.66),u={frame:o,glass:c,cell:[1.8,3.1],bar:[.18,.24],lit:a?.34:a1(e)*.6,split:!0,spandrel:.24,palette:0},d=(e,t)=>{let n=e/2,r=n-t;return[[-r,n],[r,n],[n,r],[n,-r],[r,-n],[-r,-n],[-n,-r],[-n,r]]},f=(e,t,i,a=i,o=1.1,c=3)=>{let f=d(i,o),p=d(a,a/i*o),m=(n,r)=>[W(f[n][0],p[n][0],r),W(e,t,r),W(f[n][1],p[n][1],r)];r.loop(f,e,t,u,p);for(let e=0;e<8;e++)n.beam(m(e,0),m(e,1),.17,s);for(let r=0;r<8;r+=2)for(let a=1;a<=c;a++){let l=m(r,0),u=m(r+1,0),d=m(r,1),f=m(r+1,1),p=Math.max(1,Math.round((i-2*o)/1.8)),h=Math.round(a/(c+1)*p)/p,g=[0,1,0,-1][r/2]*.12,_=[1,0,-1,0][r/2]*.12;n.beam([W(l[0],u[0],h)+g,e,W(l[2],u[2],h)+_],[W(d[0],f[0],h)+g,t,W(d[2],f[2],h)+_],.15,s)}for(let r=e+22;r<t-8;r+=22){let o=W(i,a,(r-e)/(t-e))+.5;n.box(o,1.5,o,l,{at:[0,r,0]});for(let e of[-.85,0,.85])n.box(o+.14,.16,o+.14,s,{at:[0,r+e,0]})}},p=(e,t)=>{n.box(t+.5,1.1,t+.5,l,{at:[0,e+.55,0],top:o});for(let r of[-1,1])n.box(t+.62,.16,.12,`#eaf4ff`,{at:[0,e-.35,r*(t/2+.2)],glow:a?2.4:1.5}).box(.12,.16,t+.62,`#eaf4ff`,{at:[r*(t/2+.2),e-.35,0],glow:a?2.4:1.5})},m=(e,t)=>{for(let[r,i]of[[1,1],[-1,1],[1,-1],[-1,-1]])n.beam([r*t,e,i*t],[r*t,e+1.1,i*t],.05,`#5a6478`).bulb(.28,`#ff4a3a`,[r*t,e+1.2,i*t],2.6)},h=(t,r)=>{for(let i=0;i<5;i++){let i=(e.rng()-.5)*r,a=(e.rng()-.5)*r,o=1+e.rng()*1.2;n.box(o*1.5,o,o*1.2,`#aab3c4`,{at:[i,t+o/2,a],top:`#d5dbe6`}).cyl(o*.4,o*.4,.12,`#4a5468`,{at:[i,t+o+.05,a],seg:8})}},g=(e,t,r,i,a=.55)=>{for(let o=0;o<7;o++){let s=W(r,i,o/7),c=W(r,i,(o+1)/7),l=a*(1-o/7*.75),u=a*(1-(o+1)/7*.75),d=o%2?`#f6f2ee`:`#e2452f`;for(let r=0;r<3;r++){let i=r/3*B,a=(r+1)/3*B;n.beam([e+Math.sin(i)*l,s,t+Math.cos(i)*l],[e+Math.sin(i)*u,c,t+Math.cos(i)*u],.11,d,{seg:3}).beam([e+Math.sin(i)*l,s,t+Math.cos(i)*l],[e+Math.sin(a)*u,c,t+Math.cos(a)*u],.06,d,{seg:3})}}n.bulb(.36,`#ff3b30`,[e,i,t],3)};n.box(18,.5,18,`#8d93a2`,{at:[0,.25,0],top:`#aeb4c2`}).box(17.4,.9,17.4,s,{at:[0,5.25,0],top:`#eef2f8`}),r.box(16.4,16.4,.5,4.8,{...u,cell:[2.3,4.3],bar:[.24,.3],lit:.8,split:!1,spandrel:0,palette:1}),n.box(6,.3,2.6,H(o,.2),{at:[0,3.7,8.9]}).box(5.6,.1,2.2,`#fff0c8`,{at:[0,3.52,8.9],glow:1.5}).box(3.4,2.8,.3,`#2a3348`,{at:[0,1.9,8.25]}).box(.12,2.6,.36,s,{at:[0,1.9,8.28]});for(let e of[-1,1])n.box(3,.7,.9,`#6d7486`,{at:[e*6.2,.7,8.4]}).blob(.8,`#3f7a4a`,{at:[e*6.2,1.35,8.4],s:[1.7,.7,.6],top:`#7cba5e`,seed:e+3,detail:1});if(i===0)f(5.7,47,16,15.2),p(47,15.2),m(48.1,6.6),f(48.1,68,12,11.4,.9,2),p(68,11.4),f(69.1,78,7.6,7,.6,1),p(78,7),n.taper(5.6,5.6,1.4,1.4,4,o,{at:[0,81,0],top:`#f4f8ff`}).beam([0,82.8,0],[0,90,0],.32,`#ffffff`,{w2:.07}).bulb(.4,`#ff3b30`,[0,90,0],3);else if(i===1)f(5.7,77,15.6,15.6,.5,5),p(77,15.6),n.box(8,2.4,7,l,{at:[-1.6,79.3,-1],top:o}),h(78.1,9),m(78.1,7.2),g(3.8,-2.6,78.1,90);else{let e=e=>W(80,67.1,(e+7.5)/15);f(5.7,66,15.8,15,1.05,3),p(66,15);let t={...u,lit:u.lit*.6};r.quad([-7,7.4],[7,7.4],67.1,e(-7.4),t,[-7,-7.4],[7,-7.4]),r.quad([7,-7.4],[-7,-7.4],66,e(-7.4),t),r.quad([7,7.4],[7,-7.4],67.1,e(-7.4),t,void 0,void 0,e(7.4)).quad([-7,-7.4],[-7,7.4],67.1,e(7.4)+.05,t,void 0,void 0,e(-7.4));for(let t of[-1,1])n.beam([t*7,e(7.4),7.4],[t*7,e(-7.4),-7.4],.3,s).bulb(.34,`#ff4a3a`,[t*7,80.4,-7.4],2.6);n.beam([-7,80,-7.4],[7,80,-7.4],.3,s),g(0,-6,78,90,.45)}return l1(n,r)},neontower(e){let t=e.c,n=`#ff3d9a`,r=`#ffe14d`,i=`#4dff9a`,a=`#1d2148`;if(e.lod){let a=30+e.rng()*22,o=new G().box(12,a,12,`#151838`,{at:[0,a/2,0],top:`#2c3270`}),s=[t,n,r,i,`#9b6bff`],c=Math.floor(e.rng()*5);for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]])o.beam([e*6,0,t*6],[e*6,a,t*6],.16,s[c],{glow:2.4});for(let t=1;t<7;t++)for(let n of[0,90,180,270]){let r=n*Math.PI/180,i=4+e.rng()*7;o.quad(i,.7+e.rng(),s[Math.floor(e.rng()*5)],{at:[Math.sin(r)*6.08,t/7*a,Math.cos(r)*6.08],rot:[0,n,0],glow:e.rng()<.6?1.7:void 0})}return o}let o=new G,s=new G,c=new G,l=new t1(e.rng);l.box(13,12.4,0,4.6,{frame:a,glass:`#232a5c`,cell:[3.25,4.6],bar:[.5,.6],lit:0,palette:2}).box(13,12.4,4.6,44,{frame:a,glass:`#10163a`,cell:[2.17,2.8],bar:[.42,.8],lit:.34,split:!0,palette:2,glow:1.3}),o.rbox(13.6,1,13,`#2b3164`,{at:[0,44,0],r:.15}).box(8,3.4,7,`#262c5c`,{at:[0,46,-1.4],top:`#3b448c`}).beam([2,47,-1.4],[2,50,-1.4],.12,`#8a92d8`).bulb(.3,`#ff3b30`,[2,50,-1.4],3);for(let[e,r,i]of[[1,1,t],[-1,1,n],[1,-1,n],[-1,-1,t]])o.beam([e*6.55,0,r*6.25],[e*6.55,44,r*6.25],.17,i,{glow:2.4});for(let[e,n]of[[4.6,r],[43.3,t]])for(let t of[1,-1])o.box(13.2,.2,.14,n,{at:[0,e,t*6.3],glow:2.4}).box(.14,.2,12.6,n,{at:[t*6.6,e,0],glow:2.4});o.quad(7,3.4,`#ff8fd0`,{at:[0,1.9,6.24],glow:1.3,top:`#7a4dff`}).box(.2,3.6,.2,t,{at:[-3.6,1.9,6.35],glow:2.4}).box(.2,3.6,.2,t,{at:[3.6,1.9,6.35],glow:2.4});let u=(e,t,n,r,i,a,s,c,l,u=6.9)=>{o.rbox(r,i,.7,`#0f1230`,{at:[t,n,u],r:.12});let d=u+.4;for(let a of[-1,1])e.box(.16,i,.12,c,{at:[t+a*r/2,n,d],glow:2.6}).box(r,.16,.12,c,{at:[t,n+a*i/2,d],glow:2.6});e.text(a,s,c,{at:[t,n,d+.05],vertical:l,glow:2.4})};u(s,-4.6,24,3.1,19,`カラオケ`,2.7,n,!0),u(c,2.4,33.6,7.2,4.6,`ゲーム`,2.2,r,!1),u(s,3,11.4,6.4,3.2,`寿司`,2.4,i,!1),c.extrude(Array.from({length:10},(e,t)=>{let n=t/10*B+Math.PI/2,r=t%2?1:2.2;return[Math.cos(n)*r,Math.sin(n)*r]}),.2,t,{at:[2.8,22,6.6],glow:2});for(let e of[2.9,3.5])(e>3?s:c).torus(e,.1,e>3?n:t,{at:[2.8,22,6.5],seg:26,tubeSeg:3,glow:2.6});let d=s.build(),f=c.build();return J(q(o.build(),l.mesh(),d,f),e=>{d.visible=e%3.1>.25||e%.12>.06,f.visible=Math.floor(e*1.6)%3!=0},.8+e.rng()*3)},redtower(e){let t=new G,n=`#f0452e`,r=`#fff6ee`,i=new G,a=[[0,11.6],[6,8.2],[13,5.7],[21,3.9],[30,2.75],[40,1.9],[50,1.2],[57,.75]],o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let e=0;e<a.length-1;e++){let[i,s]=a[e],[c,l]=a[e+1],u=e%2?r:n,d=W(.62,.24,e/6);for(let[e,n]of o)t.beam([e*s,i,n*s],[e*l,c,n*l],d,u,{w2:d*.88});for(let n=0;n<4;n++){let r=o[n],a=o[(n+1)%4],f=(i+c)/2,p=(s+l)/2;if(t.beam([r[0]*l,c,r[1]*l],[a[0]*l,c,a[1]*l],d*.7,u),e)t.beam([r[0]*s,i,r[1]*s],[a[0]*p,f,a[1]*p],d*.42,u).beam([a[0]*s,i,a[1]*s],[r[0]*p,f,r[1]*p],d*.42,u).beam([r[0]*p,f,r[1]*p],[a[0]*l,c,a[1]*l],d*.42,u).beam([a[0]*p,f,a[1]*p],[r[0]*l,c,r[1]*l],d*.42,u);else for(let e=0;e<5;e++){let i=e=>{let t=W(-1,1,e)*W(s,l,.42+.5*Math.sin(e*Math.PI)),i=W(.6,5.7,Math.sin(e*Math.PI));return n%2?[r[0]*W(s,l,i/6),i,t]:[t,i,r[1]*W(s,l,i/6)]};t.beam(i(e/5),i((e+1)/5),.3,u)}}}for(let[e,n]of o)t.rbox(3,1.2,3,`#c9c2cc`,{at:[e*11.2,.6,n*11.2],r:.2});t.rbox(11,3.6,9,`#f2ede6`,{at:[0,1.8,0],r:.2,top:`#ffffff`}),t.windows(10,2.4,6,1,{at:[0,.7,4.5],rng:e.rng,lit:.8});let s=(i,a,o)=>{t.rbox(a*2,o,a*2,r,{at:[0,i,0],r:.35}).rbox(a*2.1,.45,a*2.1,n,{at:[0,i-o/2,0],r:.1}).rbox(a*2.06,.4,a*2.06,n,{at:[0,i+o/2,0],r:.1});for(let n of[0,90,180,270]){let r=n*Math.PI/180;t.quad(a*1.8,o*.46,e.night?`#ffe2a0`:`#7fb8dc`,{at:[Math.sin(r)*(a+.03),i,Math.cos(r)*(a+.03)],rot:[0,n,0],glow:e.night?1.7:void 0,top:e.night?void 0:`#d5f0ff`})}};s(30.5,4.4,3.4),s(50,2.1,2),t.beam([0,57,0],[0,63,0],.55,r,{w2:.4}).beam([0,63,0],[0,67,0],.32,n,{w2:.2}).beam([0,67,0],[0,70,0],.16,r,{w2:.05});for(let e of[58.5,60.5,62.5])for(let n of[0,1])t.beam(n?[-1,e,0]:[0,e,-1],n?[1,e,0]:[0,e,1],.07,r);if(e.night)for(let e=1;e<a.length;e++)for(let[n,r]of o)t.bulb(.32,`#ffb347`,[n*(a[e][1]+.2),a[e][0],r*(a[e][1]+.2)],2.6);for(let[e,t]of[[70,0],[33.2,4.4]])for(let[n,r]of t?o:[[0,0]])i.bulb(t?.34:.5,`#ff2a20`,[n*t,e,r*t],3.2);let c=i.build();return J(q(t.build(),c),e=>{c.visible=e%1.6<.8},e.rng()*1.6)},windmill(e){let t=new G,n=`#fff6e6`,r=`#8a5a34`,i=`#c8462f`,a=(e,t)=>[e,t];t.spin([a(4.1,0),a(4,1.6)],8,e=>Math.floor(e*8)%2?`#a89c90`:`#bfb4a6`,{crisp:!0}).spin([a(3.7,1.6),a(3.3,5.2),a(2.6,12)],8,e=>Math.floor(e*8)%2?n:`#efe0c8`,{crisp:!0}),t.spin([a(2.95,11.8),a(2.9,12.2),a(2.6,13.2),a(1.5,14.8),a(0,15.4)],8,e=>Math.floor(e*8)%2?i:H(i,.05),{crisp:!0}),t.spin([a(3.2,5),a(4.6,5.3),a(4.6,5.5),a(3.2,5.5)],16,r,{crisp:!0}),t.ring(16,(e,r,i,a)=>{t.beam([i(4.5),5.5,a(4.5)],[i(4.5),6.4,a(4.5)],.06,n,{seg:3})}).torus(4.5,.07,n,{at:[0,6.4,0],rot:[90,0,0],seg:16,tubeSeg:3}),t.ring(8,(e,n,i,a)=>{n%2&&t.beam([i(3.7),2.4,a(3.7)],[i(4.4),5.1,a(4.4)],.12,r)},Math.PI/8),t.rbox(1.7,2.8,.4,r,{at:[0,1.4,3.75],r:.08}).rbox(1.3,2.4,.42,`#3f7fd0`,{at:[0,1.3,3.82],r:.05});for(let[e,n]of[[7.4,2.86],[9.9,2.6]])t.rbox(1.05,1.35,.3,r,{at:[0,e,n],r:.05}).quad(.75,1.05,`#ffe09a`,{at:[0,e,n+.17],glow:1.25});for(let e of[-1,1])for(let n=0;n<3;n++)t.blob(.4,`#3f8a35`,{at:[e*(1.5+n*.75),.4,3.9-n*.55],top:n%2?`#ff9ac0`:`#ffd84a`,seed:n+e,detail:0});let o=new G;o.cyl(.55,.55,.9,r,{rot:[90,0,0],seg:8}).ball(.45,n1,{at:[0,0,.55]});for(let e=0;e<4;e++){let t=new G;t.beam([0,0,0],[0,5.9,0],.14,r);for(let e=0;e<6;e++)t.beam([-.15,1.3+e*.88,.02],[1.35,1.3+e*.88,.02],.05,r,{seg:3});t.beam([1.35,1.2,.02],[1.35,5.8,.02],.05,r,{seg:3}),t.surf(3,1,(e,t)=>[.1+e*1.2,1.35+t*4.35,.08+Math.sin(e*3)*.12],e=>Math.floor(e*3)===1?`#ff6a5a`:`#ffffff`,{both:!0}),o.put(t,{rot:[0,0,e*90+20]})}let s=rg(o.build({ao:0}),0,12.6,3.3);return s.scale.setScalar(.9),J(q(t.build(),s),e=>{s.rotation.z=-e*.7},e.rng()*9)},lighthouse(e){let t=new G,n=`#e8332a`,r=`#fffaf2`,[i,a]=dg(e.theme===`ocean`?`park`:e.theme);[[0,.5,0,3.1],[2,.4,1.4,1.3],[-2.2,.35,1,1.4],[1.2,.3,2.4,.9],[-1,.3,-2,1.5],[2.3,.3,-1,1.2]].forEach(([e,n,r,o],s)=>t.blob(o,i,{at:[e,n,r],s:[1,.55,1],top:a,seed:s*5+2,rough:.2,jitter:.1,floor:-.7})),t.spin(Array.from({length:11},(e,t)=>[W(2.35,1.45,t/10),1.2+t/10*14.4]),14,(e,t)=>Math.floor(t*5)%2?r:n,{crisp:!0}),t.spin([[1.5,15.4],[2.3,15.9],[2.35,16.2],[1.3,16.2]],14,r,{crisp:!0}).torus(2.2,.06,`#3a3f58`,{at:[0,17,0],rot:[90,0,0],seg:14,tubeSeg:3}),t.ring(10,(e,n,r,i)=>{t.beam([r(2.2),16.2,i(2.2)],[r(2.2),17,i(2.2)],.05,`#3a3f58`,{seg:3})}),t.spin([[1.2,16.2],[1.2,18.4]],8,`#fff2b8`,{glow:1.2}),t.ring(8,(e,n,r,i)=>{t.beam([r(1.24),16.2,i(1.24)],[r(1.24),18.4,i(1.24)],.06,`#3a3f58`,{seg:3})}),t.spin([[1.65,18.35],[1.5,18.7],[.8,20],[.15,20.6]],12,n,{crisp:!0}).ball(.28,n1,{at:[0,20.8,0],detail:0}).beam([0,20.8,0],[0,22,0],.05,n1),t.rbox(1.2,2,.4,`#3a6fb0`,{at:[0,2.2,2.3],r:.08});for(let[e,n]of[[.25,6],[-.35,9],[.2,12]]){let r=W(2.35,1.45,(n-1.2)/14.4)+.04;t.rbox(.62,.95,.2,`#5a4a4a`,{at:[Math.sin(e)*r,n,Math.cos(e)*r],rot:[0,e*180/Math.PI,0],r:.05}).quad(.4,.7,`#ffe09a`,{at:[Math.sin(e)*(r+.11),n,Math.cos(e)*(r+.11)],rot:[0,e*180/Math.PI,0],glow:1.3})}t.box(2.2,1.6,2,r,{at:[-2.7,1.8,.6]}).gable(2.8,1.1,2.4,n,{at:[-2.7,2.6,.6],th:.2}).quad(.6,.7,`#ffe09a`,{at:[-2.7,1.8,1.62],glow:1.3});let o=e.night?.5:.28,s=dh(50,.5,4.5,`#fff3c0`,o),c=dh(50,.5,4.5,`#fff3c0`,o);s.rotation.z=-Math.PI/2,c.rotation.z=Math.PI/2;let l=rg(q(s,c),0,17.3,0);return J(q(t.build(),l),e=>{l.rotation.y=e*.6},e.rng()*9)},factory(e){let t=new G,n=new G;t.box(24,.4,16,`#8d8a94`,{at:[0,.2,0]}).box(15,6.4,12,`#8f4334`,{at:[-3.8,3.5,-1],top:`#b0573f`});for(let n=0;n<4;n++)t.extrude([[0,0],[3.75,0],[0,2.7]],12.2,`#6d7488`,{at:[-11.3+n*3.75,6.7,-1]}).quad(12,2.4,e.night?`#ffd98a`:`#a8dcf0`,{at:[-11.34+n*3.75,8,-1],rot:[0,-90,0],glow:e.night?1.4:void 0});t.windows(14,4.2,6,2,{at:[-3.8,1.4,5.02],rng:e.rng,lit:.6,frame:`#e8dccb`,fill:[.62,.66],glass:`#4d6d8a`}).rbox(3.2,3.6,.3,`#ffb01f`,{at:[1.2,2,5.05],r:.06});for(let e=0;e<5;e++)t.box(3.1,.1,.1,`#c98200`,{at:[1.2,.7+e*.68,5.24]});let r=(e,n,r,i)=>t.spin([[i*1.25,.4],[i,2],[i*.8,r-3],[i*.8,r-1.6],[i*.78,r-1.6],[i*.76,r-.2],[i*.95,r],[i*.7,r],[i*.6,r-1]],12,(e,t)=>t<.25?`#c9c2c4`:t<.38?`#e9e4e2`:t<.63?`#e8453a`:t<.88?`#e9e4e2`:`#4a3f48`,{crisp:!0,at:[e,0,n]});r(6.3,-3.6,20,1.35),r(9.8,-3.6,16.5,1.2);for(let[e,n]of[[6.4,3],[9.9,3]]){t.cyl(1.55,1.55,4.6,`#d9e2ea`,{at:[e,3.3,n],seg:14,top:`#ffffff`}).dome(1.55,`#eef4f8`,{at:[e,5.6,n],seg:12}).cyl(1.6,1.6,.35,`#2fa8a0`,{at:[e,3.6,n],seg:14});for(let r of[-1,1])t.beam([e+r,.4,n+.8],[e+r,1.4,n+.8],.14,`#5a6070`)}t.tube([[6.4,6.9,3],[6.4,8.2,3],[5,8.4,1],[3.4,7.2,0]],.3,`#2fa8a0`,{seg:10,radial:6}).tube([[9.9,7,3],[9.9,8,1],[9.8,8.4,-2.6]],.3,`#ffb01f`,{seg:8,radial:6}).beam([6.4,4.4,4.6],[9.9,4.4,4.6],.2,`#e8453a`,{seg:6}),n.extrude(Array.from({length:40},(e,t)=>{let n=t/40*B,r=t%4<2?1.75:1.38;return[Math.cos(n)*r,Math.sin(n)*r]}),.35,`#ffc23a`,{holes:[Array.from({length:10},(e,t)=>{let n=-t/10*B;return[Math.cos(n)*.5,Math.sin(n)*.5]})]});for(let e=0;e<5;e++)n.disc(.24,`#b8780f`,{at:[Math.cos(e*1.257)*.95,Math.sin(e*1.257)*.95,.19],seg:8});let i=rg(n.build({ao:0}),-9,4.6,5.3),a=ng(7,{at:[6.3,20,-3.6],rise:9,size:2,spread:.6,drift:[5,0,0],life:6,color:`#c3c9d4`,top:`#ffffff`}),o=ng(6,{at:[9.8,16.5,-3.6],rise:8,size:1.7,spread:.6,drift:[5,0,0],life:5.5,color:`#c3c9d4`,top:`#ffffff`,seed:5});return J(q(t.build(),i,a.mesh,o.mesh),e=>{i.rotation.z=-e*.8,a.update(e),o.update(e)},3+e.rng()*9)},bridge(e){let t=new G,n=`#d8402c`,r=`#8f2a20`,i=e=>{let t=Math.abs(e);return t<24?11+18*(t/24)**2:W(29,9.6,(t-24)/16)-Math.sin((t-24)/16*Math.PI)*1.6};for(let r of[-1,1]){let i=r*24;t.rbox(5,4,8,`#9a94a0`,{at:[i,1.6,0],r:.4,top:`#cbc5cf`});for(let r of[-3.4,3.4])t.taper(1.9,1.5,1.2,1.1,27.5,n,{at:[i,15.75,r],top:U(n,.08)}).rbox(1.6,.7,1.5,n,{at:[i,30,r],r:.12}),e.night&&t.bulb(.35,`#ff3b30`,[i,30.6,r],3);for(let[e,r]of[[6.8,1],[15.5,1.1],[21.5,1],[27.6,1.3]])t.rbox(1.1,r,5.8,n,{at:[i,e,0],r:.1});for(let e of[-.5,.5])t.beam([i,16,e*-5.4],[i,21,e*5.4],.22,n)}t.box(80,.7,7,`#5a5666`,{at:[0,9,0],top:`#6d6878`}).box(80,.75,.5,n,{at:[0,9.1,3.5]}).box(80,.75,.5,n,{at:[0,9.1,-3.5]});for(let e=0;e<16;e++)t.quad(2.4,.18,`#ffe9a0`,{at:[-37.5+e*5,9.37,0],rot:[-90,0,0]});for(let a of[-3.4,3.4]){for(let e=0;e<32;e++){let o=-40+e*2.5,s=o+2.5;t.beam([o,i(o),a],[s,i(s),a],.24,n),Math.abs(Math.abs(s)-24)>1&&e<31&&t.beam([s,9,a],[s,i(s),a],.06,`#f0a090`,{seg:3});let c=e%2;t.beam([o,9-(c?1.9:.3),a],[s,9-(c?.3:1.9),a],.15,r)}if(t.beam([-40,7.1,a],[40,7.1,a],.18,r),e.night)for(let e=0;e<=16;e++)t.bulb(.2,`#ffe0a0`,[-40+e*5,i(-40+e*5)+.3,a],2.4)}return[[`#ffb01f`,-28,1.6],[`#2f8bff`,-9,-1.6],[`#ffffff`,5,1.6],[`#3fcf7f`,17,-1.6],[`#ff5fa2`,31,1.6]].forEach(([e,n,r])=>{t.rbox(3,.8,1.5,e,{at:[n,9.95,r],r:.18}).rbox(1.6,.65,1.3,`#cfe8f5`,{at:[n-.1,10.6,r],r:.15})}),t},ruins(e){let t=new G,[n,r]=e.theme===`park`||e.theme===`ocean`||e.theme===`sky`||e.theme===`jungle`?[`#bdb39d`,`#efe8d6`]:dg(e.theme),i=e.snow?`#ffffff`:e.theme===`desert`?`#e6b98a`:`#7faa4a`,a=(i,a,o,s)=>{let c=new G,l=e.lod?6:14;c.box(1.9,.4,1.9,n,{at:[0,.55,0],top:r}).spin([[.775,.7],[.744,.95],[.62,1.1],[.589,o*.5],[.5332,o]],l,e=>Math.floor(e*l)%2?r:V(n,r,.4),{crisp:!0}),s?c.blob(.5332,n,{at:[0,o-.05,0],top:r,seed:i+o,s:[1,.55,1],detail:1,rough:.25}):c.spin([[.5332,o],[.806,o+.35]],l,r,{}).box(1.798,.35,1.798,r,{at:[0,o+.5,0]}),t.put(c,{at:[i,0,a]})};if(t.box(10,.35,5.6,n,{at:[0,.17,0],top:V(n,r,.5)}),e.lod||t.box(9,.3,4.6,V(n,r,.6),{at:[0,.42,0]}),a(-3.6,.9,6,!1),a(-.9,.9,6,!1),a(1.9,.9,3.7,!0),e.lod||(a(3.9,.9,2,!0),a(-3.6,-1.6,6,!1),a(-.9,-1.6,4.6,!0),a(3.2,-1.6,5,!0)),t.box(4.8,.7,1.5,r,{at:[-2.25,7.05,.9]}).box(5.1,.28,1.7,V(n,r,.6),{at:[-2.25,7.5,.9]}).box(.5,.8,.5,r,{at:[-.2,7.9,.9],rot:[0,20,12]}),!e.lod){t.extrude([[-2.3,0],[2.3,0],[0,.95]],1.1,r,{at:[-2.4,7.62,.9]});for(let[e,i,a]of[[2.4,2.3,74],[3.9,2.1,100]])t.cyl(.55,.58,1.3,n,{at:[e,.85,i],rot:[90,0,a],seg:12,top:r});t.blob(.4,n,{at:[.4,.6,2.3],top:r,seed:3}).blob(.3,n,{at:[1,.5,2.6],top:r,seed:5});for(let[e,n,r,a]of[[-3.8,.62,2.1,.75],[4.4,.6,-.3,.7],[1.9,.6,-1.2,.8],[-2.8,7.7,1.3,.45],[.2,.35,2.7,.6]])t.blob(a,H(i,.08),{at:[e,n,r],s:[1.2,.28,.9],top:i,seed:e});if(i===`#7faa4a`)for(let e=0;e<9;e++){let n=-4.4+e*.52,r=.6+K(e)*1.6;t.surf(1,3,(t,i)=>[n+(t-.5)*.3*(1.1-i)+Math.sin(i*5+e)*.06,7-i*r,1.72+Math.sin(i*3)*.05],e%2?`#5f9a3a`:`#7dbb4c`,{both:!0})}}return t},pyramid(e){let t=new G,n=e.snow?`#b9c6d6`:e.night?`#8a6f5c`:`#d8a55c`,r=e.snow?`#ffffff`:e.night?`#c4a07c`:`#f6d694`,i=28.4/15;for(let e=0;e<15;e++){let a=49*(1-e/15),o=dm(V(n,r,e/15),(K(e*3)-.5)*.03);t.taper(a,a,a-.7,a-.7,i,H(o,.045),{at:[0,i*(e+.5),0],top:o})}for(let a=0;a<90;a++){let a=Math.floor(e.rng()**1.6*14),o=49*(1-a/15)/2-.2,s=Math.floor(e.rng()*4),c=(e.rng()*2-1)*(o-1.4),l=s*Math.PI/2,u=1.6+e.rng()*1.8,d=dm(V(n,r,a/15),(e.rng()-.45)*.1);t.box(u,i*(.86+e.rng()*.12),.9,H(d,.03),{at:[Math.sin(l)*o+Math.cos(l)*c,i*(a+.5),Math.cos(l)*o-Math.sin(l)*c],rot:[0,s*90,0],top:d})}t.surf(4,1,(e,t)=>{let n=e*B+Math.PI/4,r=t?0:2.6;return[Math.sin(n)*r,28.4+(t?2.1:0),Math.cos(n)*r]},e=>Math.floor(e*4)%2?`#ffd34a`:`#ffe99a`,{closed:!0,glow:1.15}),t.rbox(8,6.4,5,H(n,.04),{at:[0,3.2,23.5],r:.3,top:r}).extrude([[-1.9,0],[1.9,0],[1.4,4],[-1.4,4]],.2,`#2a1a16`,{at:[0,.4,26.02]}).rbox(9,1,5.6,r,{at:[0,6.6,23.5],r:.2}),t.disc(.75,`#2f8fd0`,{at:[0,5.3,26.05],s:[1.6,.8,1],seg:12}).disc(.45,`#ffd34a`,{at:[0,5.3,26.08],seg:10,glow:1.4}).disc(.2,`#20140f`,{at:[0,5.3,26.1],seg:8});for(let e=0;e<3;e++)t.box(5.4-e*.5,.3,1,r,{at:[0,.15+e*.12,27.9-e*.7]});for(let e of[-1,1])t.spin([[.5,0],[.35,.3],[.35,1.6],[.9,2.1],[.75,2.1]],8,`#c98a3a`,{at:[e*4.8,0,27.1]}).cone(.6,1.3,`#ff9a2a`,{at:[e*4.8,2.6,27.1],seg:6,glow:2.2,top:`#ffe27a`});for(let[e,i,a]of[[14,25.5,1],[-17,25,1.3],[-12,26.5,.8],[20,25.8,1.5]])t.box(a*1.5,a,a,n,{at:[e,a*.4,i],rot:[0,e*12,8],top:r});return t},sphinx(e){let t=new G,n=e.night?`#a5876a`:`#e2b063`,r=H(n,.1),i=U(n,.1),a=`#2f6fc0`,o=`#ffcb45`;t.rbox(10,1.4,24,r,{at:[0,.7,0],r:.3,top:n}),t.loft([{at:[0,4,-11.2],r:[.6,.8]},{at:[0,4.6,-10],r:[3,3.2]},{at:[0,4.5,-6],r:[3.2,3.3]},{at:[0,4.6,0],r:[2.8,2.7]},{at:[0,5.2,3.6],r:[3.4,2.9]},{at:[0,5.4,5.6],r:[2.7,2.2]},{at:[0,5.2,6.7],r:[1.2,1]},{at:[0,5.1,6.9],r:.02}].map(e=>({at:[e.at[2],e.at[1],0],r:e.r})),10,(e,t)=>V(r,i,.5+.5*Math.cos(e*B)*.9+t*.05),{rot:[0,-90,0],blend:!0});for(let e of[-1,1]){t.rbox(2,1.9,11,n,{at:[e*3,2.3,6.6],r:.45,top:i}).rbox(2.4,1.5,2.4,n,{at:[e*3,2.1,11],r:.5,top:i}).blob(2.5,r,{at:[e*3,3.2,-7],s:[.75,1.05,1.35],top:i,rough:.05,detail:2});for(let n of[-.6,0,.6])t.box(.12,1,.2,r,{at:[e*3+n,2,12.2]})}t.tube([[2.6,1.8,-11],[3.9,1.9,-8.5],[4.1,2,-5.5]],.32,n,{seg:6,radial:5}),t.surf(16,6,(e,t)=>{let n=(e-.5)*4.5,r=[1.95,2.45,2.6,2.35,2.05,1.5,0][Math.round(t*6)],i=[6.7,8,9.4,11,12.2,13.1,13.5][Math.round(t*6)];return[Math.sin(n)*r*-1,i,-Math.cos(n)*r*.85+4.7]},(e,t)=>Math.floor(t*6)%2?a:o,{both:!0,crisp:!0}),t.rbox(3.1,4,2.2,n,{at:[0,10.4,5.4],r:.6,top:i}).box(3.7,.55,2.4,o,{at:[0,12.2,5.35]});for(let e=0;e<5;e++)for(let n of[-1,1])t.box(.95,.5,.4,e%2?a:o,{at:[n*1.95,7.1+e*.52,5.7-e*.05],rot:[0,0,n*4]});for(let e of[-1,1])t.box(.75,.3,.1,`#ffffff`,{at:[e*.72,10.75,6.52]}).box(.28,.3,.12,`#1f2a3a`,{at:[e*.72,10.75,6.55]}).box(1,.13,.12,`#1f2a3a`,{at:[e*.76,11.1,6.53],rot:[0,0,e*5]}).box(.35,.09,.1,`#1f2a3a`,{at:[e*1.22,10.72,6.5]});t.taper(.75,.6,.4,.3,1,i,{at:[0,10.1,6.6]}).box(1.1,.2,.15,r,{at:[0,9.25,6.52]}).taper(.45,.45,.65,.6,1.7,a,{at:[0,7.8,6.3],rot:[8,0,0]}).tube([[0,12.3,6.6],[0,12.9,6.95],[0,13.5,6.7]],.17,o,{seg:4,radial:4}).bulb(.16,`#ff4a3a`,[0,13.5,6.85],1.8);for(let e=0;e<3;e++)t.torus(1.5+e*.35,.16,e%2?a:o,{at:[0,6.9-e*.28,5.4+e*.12],rot:[78,0,0],seg:14,tubeSeg:4});return t}},d1=`#d8402a`,f1=`#a82c1c`,p1=`#2c2a33`,m1=`#f5b92e`,h1=`#fff8ec`,g1=`#4a5468`,_1=`#8a5a34`;function e0(e,t,n=.5,r=!1){let i=new G,a=r?2:1.25;i.spin(Array.from({length:8},(e,t)=>{let r=t/7;return[n*(.62+.38*Math.sin(r*Math.PI))*(t%2?1:.96),(r-.5)*n*2.1]}),12,(t,n)=>V(U(e,.05),e,Math.abs(n-.5)*1.6),{glow:a,blend:!0});for(let e of[-1,1])i.cyl(n*.6,n*.6,.12,p1,{at:[0,e*n*1.08,0],seg:10});return t&&i.text(t,n*1.05,e===h1?`#c8241c`:`#2a1410`,{at:[0,0,n*1.02],res:16}),i.beam([0,-n*1.1,0],[0,-n*1.6,0],.03,`#e8332a`,{seg:3})}var t0=(e,t)=>e.snow?`#eef5fd`:t,n0={torii(e){let t=new G,n=e.theme===`neon`||e.theme===`cyber`?`#ff3d6a`:d1,r=e.lod?6:12;for(let i of[-1,1])t.beam([i*3.05,.3,0],[i*2.8,6.9,0],.42,n,{w2:.36,seg:r}),e.lod||t.spin([[.62,0],[.58,.9],[.44,1]],r,p1,{at:[i*3.05,0,0]}).cyl(.42,.42,.2,p1,{at:[i*2.8,6.5,0],seg:r}).box(.34,.42,.3,p1,{at:[i*3.5,5.4,0]});t.box(7.6,.55,.42,n,{at:[0,5.4,0]});let i=(n,r,i,a,o,s)=>t.surf(e.lod?4:10,4,(e,t)=>{let o=(e-.5)*n*(1+(t===.25||t===.5?.02:0)),s=(Math.abs(e-.5)*2)**2.4*.65,c=Math.round(t*4)%4;return[o,r+s+(c===0||c===3?0:i),(c<2?a:-a)/2*(c===0||c===3?.88:1)]},(e,t)=>s&&Math.floor(t*4)===1?s:o,{crisp:!0});if(i(8.3,6.6,.5,.75,n),i(9,7.1,.42,1,t0(e,p1),t0(e,U(p1,.08))),!e.lod)for(let e of[-1,1])t.quad(.8,.46,n,{at:[e*4.12,7.32,0],rot:[0,e*90,0]});if(t.box(.95,1.2,.3,e.lod?p1:m1,{at:[0,6.1,0]}),!e.lod){t.box(.75,1,.34,`#3a2a2a`,{at:[0,6.1,0]}).text(`夢`,.72,`#ffe08a`,{at:[0,6.08,.18]}),t.loft(Array.from({length:13},(e,t)=>{let n=t/12;return{at:[(n-.5)*5.6,5.05-Math.sin(n*Math.PI)*.75,.32],r:.1+.13*Math.sin(n*Math.PI)}}),6,(e,t)=>(Math.floor(e*6)+Math.floor(t*12))%3?`#e3c88a`:`#c5a25e`,{crisp:!0});for(let e of[-1.7,-.6,.6,1.7]){let n=5.02-Math.sin((e/5.6+.5)*Math.PI)*.95;for(let r=0;r<3;r++)t.quad(.26,.36,`#ffffff`,{at:[e+(r%2?.12:-.04),n-.2-r*.3,.38],rot:[0,r%2?25:-25,0]})}for(let e of[-1,1])t.box(1.5,.35,1.5,`#a9a6a0`,{at:[e*3.05,.1,0]})}return t},pagoda(e){let t=new G,n=t0(e,g1),r=`#ffd98a`;t.taper(13.4,13.4,12.6,12.6,1.4,`#8f8a86`,{at:[0,.7,0],top:`#c3beb8`}).box(12.8,.2,12.8,`#d8d3cc`,{at:[0,1.45,0]});for(let e=0;e<4;e++)t.box(3,.35,.5,`#c3beb8`,{at:[0,1.25-e*.35,6.6+e*.4]});let i=1.5;for(let a=0;a<5;a++){let o=7.4-a*.92,s=a?2.15:3,c=o+5.4-a*.35;t.box(o,s,o,h1,{at:[0,i+s/2,0]});for(let e of[-1,1])for(let n of[-1,-.34,.34,1])t.box(.34,s,.34,d1,{at:[n*o*.5,i+s/2,e*o*.5]}).box(.34,s,.34,d1,{at:[e*o*.5,i+s/2,n*o*.5]});t.box(o+.5,.3,o+.5,f1,{at:[0,i+s-.1,0]}).box(o+.36,.24,o+.36,d1,{at:[0,i+s*.42,0]});for(let n of[0,90,180,270]){let c=n*Math.PI/180,l=o/2+.03;t.quad(o*.27,s*.78,a?r:`#7a2a1c`,{at:[Math.sin(c)*l,i+s*.45,Math.cos(c)*l],rot:[0,n,0],glow:a?e.night?1.7:1.1:void 0}),a||t.quad(o*.02,s*.74,m1,{at:[Math.sin(c)*(l+.02),i+s*.45,Math.cos(c)*(l+.02)],rot:[0,n,0]})}if(a){let e=o+1.5;t.box(e,.16,e,f1,{at:[0,i+.1,0]});for(let n of[-1,1])t.box(e,.1,.1,d1,{at:[0,i+.72,n*e*.5]}).box(.1,.1,e,d1,{at:[n*e*.5,i+.72,0]}).box(e,.08,.08,d1,{at:[0,i+.42,n*e*.5]}).box(.08,.08,e,d1,{at:[n*e*.5,i+.42,0]})}t.eaves(c,c,2.1,a===4?.8:o*.62,a===4?.8:o*.62,n,{at:[0,i+s+.05,0],lift:.85,edge:e.snow?`#c5d5e6`:`#343b4c`,under:`#8a3424`,seg:6,rows:3});for(let[e,n]of[[1,1],[-1,1],[1,-1],[-1,-1]])t.cone(.16,.4,m1,{at:[e*c*.49,i+s+.45,n*c*.49],seg:5});i+=s+1.806}i-=.1,t.box(1.3,.5,1.3,g1,{at:[0,i+.2,0]}).beam([0,i,0],[0,32,0],.13,m1,{w2:.06});for(let e=0;e<7;e++)t.torus(.62-e*.055,.08,m1,{at:[0,i+1+e*.5,0],rot:[90,0,0],seg:10,tubeSeg:4});t.ball(.22,m1,{at:[0,31.7,0]});for(let e of[-1,1])t.spin([[.6,0],[.5,.3],[.25,.4],[.25,1.2],[.55,1.4],[.55,2],[.9,2.1],[0,2.7]],6,`#a9a6a0`,{at:[e*3.4,0,7.2]}).box(.6,.4,.6,r,{at:[e*3.4,1.7,7.2],glow:1.5});return t},castlejp(e){let t=new G,n=t0(e,`#4f6078`),r=e.snow?`#c5d5e6`:`#38465a`,i=`#ffd98a`,[a,o]=[`#6e6a6c`,`#a7a29c`],s=(e,n,r,i,s,c)=>{let l=(e,t,n)=>{let r=Math.floor(e/6)%4,i=e%6/6*2-1;return r===0?[i*t,n]:r===1?[t,-i*n]:r===2?[-i*t,-n]:[-t,i*n]};t.surf(24,5,(t,a)=>{let o=c*(1-a)**2,[u,d]=l(Math.round(t*24)%24,r/2+o,i/2+o);return[e+u,a*s,n+d]},(e,t)=>V(a,o,K(Math.floor(e*24)*7+Math.floor(t*5)*31)*.8+t*.2),{closed:!0,crisp:!0}).box(r+.4,.4,i+.4,h1,{at:[e,s,n]})};s(2,0,21,18,7.5,3),s(-11.4,2.5,7.4,7.4,5,2);let c=(a,o,s,c,l,u,d,f,p,m,h=3)=>{t.box(c,u,l,h1,{at:[a,s+u/2,o]}).box(c+.12,u*.34,l+.12,`#3a3440`,{at:[a,s+u*.17,o]}),t.windows(c*.86,u*.44,m,1,{at:[a,s+u*.42,o+l/2+.02],rng:e.rng,lit:e.night?.95:.55,fill:[.42,.9],glass:`#4a4250`,warm:[i],glow:e.night?1.8:1.15});for(let n of[-1,1])t.windows(l*.86,u*.44,m-1,1,{at:[a+n*(c/2+.02),s+u*.42,o],ry:n*90,rng:e.rng,lit:e.night?.95:.4,fill:[.4,.9],glass:`#4a4250`,warm:[i],glow:e.night?1.8:1.15});return t.eaves(c+h,l+h,d,f,p,n,{at:[a,s+u,o],lift:.7,edge:r,under:`#d8d2c8`,seg:6,rows:3}),s+u+d*.84},l=(e,i,a,o,s)=>{t.gable(o,s,1.8,n,{at:[e,i,a],th:.32}).gable(o*1.03,s*1.03,.2,r,{at:[e,i,a+.9],th:.4}).extrude([[-o*.42,0],[o*.42,0],[0,s*.84]],1.4,h1,{at:[e,i,a]}).disc(s*.14,m1,{at:[e,i+s*.36,a+.72],seg:8}).ball(.22,m1,{at:[e,i+s+.1,a+.9],detail:0})},u=7.6;u=c(2,0,u,18,15,4,2.6,14,11,7),l(2,12.3,7.6,7,2.8),u=c(2,0,u,13.6,11,3.2,2.4,9.6,7.4,5);for(let e of[-2,6])l(e,17.1,5.6,4.4,1.9);u=c(2,0,u,9.4,7.6,3,2.1,6.4,5,4),u=c(2,0,u,6.6,5.4,2.8,2.9,5.2,.5,3,2.8),t.rbox(6,.6,.7,r,{at:[2,u+.45,0],r:.15}),t.box(7.8,.14,6.6,`#7a3a2a`,{at:[2,23.8,0]});for(let e of[-1,1])t.loft([{at:[2+e*2.6,u+.5,0],r:[.4,.3]},{at:[2+e*2.9,u+1.2,0],r:[.36,.26]},{at:[2+e*2.6,u+2,0],r:[.2,.14]},{at:[2+e*2.1,u+2.6,0],r:[.42,.06]}],6,m1);c(-11.4,2.5,5,6.4,6.4,3,1.8,4.2,4.2,3,2.4),c(-11.4,2.5,9.6,4.2,4.2,2.2,1.9,.6,.6,2,2.2),t.box(9,2,.7,h1,{at:[-6.6,1.5,11.6]}).eaves(9.6,1.6,.7,9,.2,n,{at:[-6.6,2.5,11.6],lift:.1,edge:r,seg:3,rows:1}).box(9,2,.7,h1,{at:[10.6,1.5,11.6]}).eaves(9.6,1.6,.7,9,.2,n,{at:[10.6,2.5,11.6],lift:.1,edge:r,seg:3,rows:1});for(let e of[-1,1])t.box(.7,4,.7,`#4a3024`,{at:[2+e*2.6,2,11.6]}).box(2.1,3,.25,`#6a4430`,{at:[2+e*1.25,1.6,11.7]});t.box(6.4,.6,.9,`#4a3024`,{at:[2,3.9,11.6]}).eaves(8,3,1.4,6,.3,n,{at:[2,4.2,11.6],lift:.4,edge:r,seg:4,rows:2});for(let[n,r,i]of[[13.6,8.6,1],[-15,9.4,.8],[15,-3,1.1]]){t.beam([n,0,r],[n+.4*i,3.4*i,r],.24,_1);for(let[a,o,s]of[[.2,2.6,1.5],[.9,3.7,1.2],[.2,4.6,.85]])t.blob(s*i,e.snow?`#4d7a63`:`#2f6b45`,{at:[n+a*i,o*i,r],s:[1.2,.42,1],top:e.snow?`#ffffff`:`#69a55c`,seed:n+o})}return t},lantern(e){if(e.lod)return new G().beam([0,0,0],[0,3,0],.1,p1).put(e0(d1,``,.55,e.night),{at:[0,2.6,0]});let t=new G,n=[new G,new G];for(let e of[-1,1])t.beam([e*2.8,0,0],[e*2.8,4.6,0],.13,d1,{seg:6}).cyl(.3,.34,.35,`#a9a6a0`,{at:[e*2.8,.17,0],seg:8}).cyl(.17,.17,.2,p1,{at:[e*2.8,4.7,0],seg:6}).cone(.2,.3,m1,{at:[e*2.8,4.95,0],seg:6});let r=e=>4.35-(1-(e/2.8)**2)*.5;for(let e=0;e<8;e++){let n=-2.8+e*.7;t.beam([n,r(n),0],[n+.7,r(n+.7),0],.035,`#5a4a3a`,{seg:3})}[-2.05,-.7,.7,2.05].forEach((t,i)=>n[i%2].put(e0(i%2?h1:d1,`夏祭り！`[i],.52,e.night),{at:[t,r(t)-.75,0]}));let i=n.map(e=>{let t=e.build({ao:0});return t.position.y=-4,rg(q(t),0,4,0)});return J(q(t.build(),...i),e=>i.forEach((t,n)=>{t.rotation.x=Math.sin(e*1.4+n*1.6)*.12,t.position.x=Math.sin(e*1.1+n*2)*.05}),e.rng()*9)},daruma(e){let t=new G,n=e.o.color??`#e02f24`,r=e=>{let t=e/10;return 4.5*Math.max(0,1-(Math.abs(t-.4)/(t>.4?.6:.52))**(t>.4?2.35:2.6))**.5};t.spin(Array.from({length:15},(e,t)=>{let n=5-5*Math.cos(t/14*Math.PI);return[t===14?0:r(n),n]}),28,(e,t)=>V(H(n,.08),U(n,.03),t),{smooth:!0});let i=(e,t,n=0)=>{let i=r(t)+n,a=e/(r(t)+.01);return[Math.sin(a)*i,t,Math.cos(a)*i]},a=(e,n,r,a,o,s=2.6)=>t.surf(16,4,(t,a)=>{let c=t*B,l=Math.sign(Math.cos(c))*Math.abs(Math.cos(c))**(2/s),u=Math.sign(Math.sin(c))*Math.abs(Math.sin(c))**(2/s);return i(l*e*a,r+u*n*a,o)},a,{closed:!0,smooth:!0,flip:!0});a(3.05,1.95,6.15,m1,.05),a(2.82,1.76,6.15,`#ffe9d2`,.1);for(let e of[-1,1]){t.put(new G().spin([[.86,0],[.86,.06],[0,.12]],16,`#ffffff`,{smooth:!0}),{at:i(e*1.15,6.3,.08),rot:[84,e*17,0]}),e<0&&t.put(new G().spin([[.5,0],[.4,.1],[0,.14]],14,p1,{smooth:!0}),{at:i(e*1.1,6.3,.16),rot:[84,e*17,0]});for(let n=0;n<6;n++){let r=n/5;t.put(new G().blob(.34-.03*n,p1,{rough:.1,detail:0,s:[1,.75,.45]}),{at:i(e*(.55+r*1.75),7.35+Math.sin(r*2.6)*.32,.12),rot:[0,e*(8+r*26),e*(20-r*60)]}),t.put(new G().blob(.32-.03*n,p1,{rough:.1,detail:0,s:[1,.7,.45]}),{at:i(e*(.45+r*1.7),5.2-Math.sin(r*2.4)*.38+r*.4,.12),rot:[0,e*(8+r*26),e*(-20+r*50)]})}for(let n=0;n<3;n++)t.tube([i(e*(2.4+n*.35),3.9-n*.55,.04),i(e*(3.1+n*.3),3.2-n*.5,.05),i(e*(3.4+n*.3),2.3-n*.35,.05)],.09,m1,{seg:5,radial:4})}t.box(.35,.25,.2,`#e8a88a`,{at:i(0,5.75,.12)}).tube([i(-.5,5.02,.12),i(0,4.86,.14),i(.5,5.02,.12)],.08,`#c8241c`,{seg:5,radial:4});let o=new G().text(`福`,2.3,m1,{res:24});return t.put(o,{at:[0,2.55,4.6],rot:[3,0,0]}),t.spin([[3.3,0],[4.05,.05],[4.1,.4],[3.5,.62]],28,(e,t)=>t<.6?`#5a2a8a`:m1,{crisp:!0})},maneki(e){let t=new G,n=`#fffdf6`,r=`#f29a3a`,i=`#3a3340`,a=`#ffb3b8`;t.rbox(8.4,1,7.2,`#c8242c`,{at:[0,.5,0],r:.35,top:`#e8434a`}).rbox(8.6,.24,7.4,m1,{at:[0,.5,0],r:.1});for(let[e,n]of[[1,1],[-1,1],[1,-1],[-1,-1]])t.beam([e*4.1,.6,n*3.5],[e*4.5,0,n*3.9],.14,m1);t.spin([[2.4,.9],[3.2,1.5],[3.3,3],[2.8,4.8],[2.2,6.4],[1.8,7.2]],18,(e,t)=>V(`#e9e2d6`,n,t*2),{smooth:!0}).sphere(1,n,{at:[0,9.3,.15],s:[3.05,2.5,2.6],seg:18,smooth:!0});for(let e of[-1,1])t.sphere(1,n,{at:[e*1.9,1.6,1.9],s:[1.15,.8,1.35],seg:10,smooth:!0}).cone(1.05,1.9,e>0?r:i,{at:[e*1.75,11.75,.1],rot:[0,0,e*-20],seg:5,s:[1,1,.65]}).cone(.65,1.3,a,{at:[e*1.72,11.62,.42],rot:[0,0,e*-20],seg:4,s:[1,1,.4]});t.sphere(1,r,{at:[1.55,10.75,.3],s:[1.35,.95,1.7],seg:10,smooth:!0}).sphere(1,i,{at:[-1.6,10.7,.1],s:[1.25,.95,1.7],seg:10,smooth:!0}).sphere(1,r,{at:[-2.2,3.4,-1.2],s:[1.4,1.6,1.4],seg:10,smooth:!0}).tube([[1.6,1.5,-2.6],[3.2,2.2,-2.8],[3.6,3.8,-2.4]],.5,i,{seg:7,radial:6});for(let e of[-1,1]){t.tube([[e*1.55,9.5,2.5],[e*1.12,9.85,2.68],[e*.7,9.5,2.72]],.13,i,{seg:6,radial:4}),t.disc(.42,`#ffc2c2`,{at:[e*2,8.75,2.22],rot:[0,e*34,0],s:[1.2,.8,1],seg:10});for(let n of[0,1])t.beam([e*1.6,8.9-n*.4,2.45],[e*3.4,9.2-n*.9,2.1],.045,`#6a6070`,{seg:3});t.tube([[e*.62,8.55,2.72],[e*.3,8.35,2.78],[0,8.65,2.8]],.075,i,{seg:5,radial:4})}t.sphere(.24,`#ff8a9a`,{at:[0,8.95,2.75],s:[1.3,.8,.8],seg:7,smooth:!0}),t.torus(1.95,.27,`#e0302a`,{at:[0,7.05,.05],rot:[82,0,0],seg:20,tubeSeg:6}).ball(.55,m1,{at:[0,6.5,2.05],detail:2,smooth:!0}).box(.7,.1,.2,`#8a5f10`,{at:[0,6.35,2.55]}),t.put(new G().surf(20,1,(e,t)=>{let n=e*B;return[Math.cos(n)*1.15*t,Math.sin(n)*1.75*t,t?0:.12]},m1,{closed:!0,flip:!0}).surf(20,1,(e,t)=>{let n=e*B;return[Math.cos(n)*1.15*1.02,Math.sin(n)*1.75*1.02,t?.02:-.4]},`#d99a1c`,{closed:!0}).text(`千万両`,.92,`#7a4a08`,{at:[0,0,.14],vertical:!0,s:[1,1,1]}),{at:[.35,3.7,3.35],rot:[-8,0,-6]}),t.sphere(1,n,{at:[1.75,4.1,2.75],s:[.75,.72,.75],seg:9,smooth:!0}).tube([[2.2,6,.9],[2.6,4.9,1.9],[1.8,4.1,2.6]],.62,n,{seg:7,radial:7,smooth:!0});let o=new G;o.tube([[0,0,0],[-.7,1.4,.2],[-.6,3,.5]],.66,n,{seg:8,radial:8,smooth:!0}).sphere(.95,n,{at:[-.55,3.5,.6],s:[1,1.05,.9],seg:10,smooth:!0}).sphere(.36,a,{at:[-.55,3.4,1.3],s:[1.1,.9,.5],seg:7,smooth:!0});for(let e of[-.45,0,.45])o.sphere(.17,a,{at:[-.55+e,3.92-Math.abs(e)*.25,1.3],s:[1,1,.5],seg:5,smooth:!0});let s=rg(o.build({ao:0}),-2,5.6,.7);return J(q(t.build(),s),e=>{let t=e%2.4;s.rotation.x=t<1.6?.42*(1-Math.cos(t/.8*B))*.9:0},.2+e.rng()*2)},koinobori(e){let t=new G;t.spin([[.5,0],[.4,.4],[.12,.5]],8,`#a9a6a0`,{crisp:!0}).beam([0,0,0],[0,13.4,0],.12,`#d8d4e0`,{seg:6});let n=new G;n.ball(.3,m1,{});for(let e=0;e<8;e++){let t=e/8*B;n.beam([0,0,0],[Math.cos(t)*.95,Math.sin(t)*.95,0],.05,`#e8332a`,{seg:3}).extrude([[0,0],[.3,.16],[0,.36]],.04,e%2?`#e8332a`:m1,{at:[Math.cos(t)*.9,Math.sin(t)*.9,0],rot:[0,0,t*180/Math.PI]})}let r=rg(n.build({ao:0}),0,13.2,.1),i=[t.build(),r],a=(e,t,n,r)=>{let i=new G,a=t*.11,o=U(n,.14);i.surf(12,14,(e,n)=>{let r=e*B,i=n<.12?.86+n:1-(n-.12)*.62,o=n>.8?(n-.8)*5:0;return[.25+n*t,Math.cos(r)*a*i*(1+o*.75)-n*t*.05,Math.sin(r)*a*i*(1-o*.92)]},(e,t)=>{let i=Math.floor(t*14),a=Math.floor(e*12);if(i<2)return r;if(i>11)return a%2?n:o;let s=Math.cos((a+.5)/12*B);return s<-.5?r:(a+i)%2?n:s>.5?H(n,.05):o},{closed:!0,crisp:!0,both:!0,flip:!0});for(let e of[-1,1])i.disc(a*.42,`#ffffff`,{at:[.3+t*.075,a*.3,e*a*.93],rot:[0,e>0?0:180,0],seg:10}).disc(a*.24,`#1f1a26`,{at:[.3+t*.075,a*.3,e*a*.96],rot:[0,e>0?0:180,0],seg:8}),i.surf(2,2,(n,r)=>[.3+t*.24+r*t*.13+n*.1,-a*.5-r*a*.9+n*a*.55,e*(a*.75+r*a*.5)],o,{both:!0});i.torus(a*.86,.045,`#ffffff`,{at:[.27,0,0],rot:[0,90,0],seg:12,tubeSeg:3});let s=ch(i,n=>[Math.min(1,n/t)**1.3*t*.06,n/t*5.2+e]);return s.position.set(0,e,0),s},o=new G;mm.slice(0,5).forEach((e,t)=>o.surf(8,1,(e,n)=>{let r=(t+n)/5*B,i=.42*(1-e*.35);return[.25+e*5.2,Math.cos(r)*i-e*.35,Math.sin(r)*i]},e,{both:!0}));let s=ch(o,e=>[e/5*.35,e]);s.position.set(0,11.9,0),i.push(q(s,a(9.8,6.9,`#33364a`,`#f4f0ea`),a(7.5,6,`#e23b30`,`#fff1e6`),a(5.5,5,`#2f7fe0`,`#eef6ff`)));let c=i[2];return J(q(...i),e=>{r.rotation.z=e*3,c.rotation.y=Math.sin(e*.5)*.14},e.rng()*9)},yatai(e){let t=new G,n=`#d8302a`,r=`#a8713e`;t.box(4.4,1.1,1.9,r,{at:[0,1,0],top:`#c98e56`}).rbox(4.8,.14,2.3,`#e0b070`,{at:[0,1.62,.1],r:.04});for(let e=0;e<8;e++)t.box(.06,1,.03,H(r),{at:[-1.95+e*.56,1,.97]});for(let e of[-1,1])for(let n of[-.9,.95])t.beam([e*2.1,.4,n],[e*2.1,3.35,n],.08,H(r,.08));for(let e of[-1,1])t.torus(.42,.09,p1,{at:[e*1.4,.45,1.12],seg:14,tubeSeg:4}).cyl(.1,.1,.2,m1,{at:[e*1.4,.45,1.12],rot:[90,0,0],seg:6}).beam([e*1.4-.4,.45,1.12],[e*1.4+.4,.45,1.12],.04,p1).beam([e*1.4,.05,1.12],[e*1.4,.85,1.12],.04,p1);t.gable(3.5,.8,5.2,n,{at:[0,3.3,0],rot:[0,90,0],th:.16});for(let e=0;e<5;e++)t.gable(3.54,.83,.5,`#fff4e0`,{at:[-2.05+e*1.03,3.3,0],rot:[0,90,0],th:.16});Array.from(`たこやき`).forEach((e,r)=>{let i=-1.5+r;t.surf(3,1,(e,t)=>[i-.46+e*.92,3.18-(1-t)*.85,1.62+Math.sin(e*5+r)*.05],n,{both:!0}).text(e,.62,`#ffffff`,{at:[i,2.77,1.69]})});for(let e=0;e<8;e++)t.ball(.17,`#d98a3a`,{at:[-.75+e%4*.36,1.82,.35+Math.floor(e/4)*.36],top:`#8a4a1c`,detail:0});t.box(1.7,.1,.95,p1,{at:[-.2,1.72,.5]}).box(1,.35,.6,`#ffffff`,{at:[1.5,1.85,.4]}),t.put(a_({shirt:`#3a6fc0`,pants:p1,hair:p1,skin:i_[0],hat:`#ffffff`,arms:0,h:1.75}),{at:[-.3,.45,-.35]}).put(s_(e.rng,0),{at:[1.4,0,2.15],rot:[0,200,0],s:.95});let i=new G;i.put(e0(d1,`た`,.34,e.night),{at:[-2.35,2.6,1.2]}).put(e0(d1,`こ`,.34,e.night),{at:[2.35,2.6,1.2]});let a=i.build(),o=ng(5,{at:[-.2,2,.5],rise:1.7,size:.3,spread:.2,life:2.6});return J(q(t.build(),a,o.mesh),e=>{a.rotation.x=Math.sin(e*1.5)*.02,o.update(e)},e.rng()*9)},onsen(e){let t=new G,[n,r]=dg(e.theme===`snow`?`snow`:`park`);t.surf(24,1,(e,t)=>{let n=e*B,r=t?0:1+.07*Math.sin(n*3);return[Math.sin(n)*4.9*r,.55,Math.cos(n)*3.9*r]},e=>Math.floor(e*24)%2?`#4fc4c4`:`#74d8d2`,{closed:!0,smooth:!0});for(let i=0;i<20;i++){let a=i/20*B,o=1+.07*Math.sin(a*3),s=.8+K(i*3)*.45;t.blob(s,n,{at:[Math.sin(a)*5.25*o,.3,Math.cos(a)*4.25*o],s:[1.05,.75,.95],top:r,seed:i,cap:e.snow?`#ffffff`:void 0,jitter:.09,rough:.18,floor:-.6})}t.blob(1.5,n,{at:[-3.6,.9,-3.4],top:r,seed:40,cap:e.snow?`#ffffff`:`#7faa4a`,capAt:.7,floor:-.8}).beam([-3.4,2.1,-2.6],[-2,1.7,-1.2],.17,`#7fae4a`,{seg:7}).surf(2,4,(e,t)=>[-2+t*.5+(e-.5)*.1,1.6-t*t*1.05,-1.2+t*.45+(e-.5)*.3],`#dff8f8`,{both:!0,glow:1});for(let[e,n,r,i]of[[-1.3,.9,15,1],[1.2,.2,-20,1.08],[2.6,1.5,-10,.72]]){let a=new G;a.blob(.62,`#a5835f`,{at:[0,.1,0],s:[1,.9,.85],top:`#c7a57e`,rough:.06,detail:2}).sphere(.52,`#b08d68`,{at:[0,.95,0],seg:9}).sphere(.4,`#f0917a`,{at:[0,.9,.2],s:[.95,.9,.85],seg:8}).box(.55,.17,.62,`#ffffff`,{at:[0,1.48,0]});for(let e of[-1,1])a.sphere(.15,`#f0917a`,{at:[e*.52,.95,0],seg:5}).tube([[e*.28,.98,.51],[e*.18,1.04,.55],[e*.08,.98,.54]],.025,`#4a2a24`,{seg:3,radial:3});a.tube([[-.13,.72,.5],[0,.67,.54],[.13,.72,.5]],.025,`#4a2a24`,{seg:3,radial:3}),t.put(a,{at:[e,.5,n],rot:[0,r,0],s:i})}t.spin([[.34,0],[.42,.42],[.36,.42],[.3,.1]],10,e=>Math.floor(e*10)%2?`#d9a766`:`#c08a4c`,{at:[4.6,1,2.7],crisp:!0}).box(.5,.1,.9,`#e4574a`,{at:[3.6,1.05,3.4],rot:[0,30,0]}),t.beam([4.6,.6,-3.2],[4.6,2.9,-3.2],.12,_1).beam([6,.6,-3.2],[6,2.9,-3.2],.12,_1).box(2,.16,.6,dm(g1,.02),{at:[5.3,3,-3.2]}).quad(1.3,1.5,`#2f5fae`,{at:[5.3,2.1,-3.15]}).text(`ゆ`,1.15,`#ffffff`,{at:[5.3,2.12,-3.12]});let i=ng(9,{at:[.2,.6,0],rise:3.4,size:.85,spread:3.2,life:5});return J(q(t.build(),i.mesh),e=>i.update(e),e.rng()*9)},fuji(e){let t=new G,n=e.night?`#2a3258`:e.theme===`sunset`?`#5a3a6a`:`#4a6a9a`,r=e.night?`#3a4478`:e.theme===`sunset`?`#9a5a78`:`#6f8fc0`,i=e.night?`#24324a`:`#4f7f5f`,a=e.theme===`sunset`?`#ffd9c8`:e.night?`#c4d0f2`:`#ffffff`,o=[0,.02,-.03,.01,-.02];t.surf(40,14,(e,t)=>{let n=Math.round(e*40)%40,r=n/40*B,i=W(130,12,t**.62),a=1+(K(n*5)-.5)*.09*(1-t)+(n%2?.022:-.022)*Math.sin(t*Math.PI);return[Math.sin(r)*i*a,88*t**1.42+(t===1?o[n%5]*90:0),Math.cos(r)*i*a]},(e,t)=>{let o=Math.floor(e*40);return t>.56+.08*Math.sin(o*1.3)+K(o*3)*.13+(o%2?.05:0)?V(a,`#dbe7fa`,o%2?0:.55):t<.2?V(i,U(i,.06),K(o+t*77)):V(n,r,(t-.15)*1.3+(o%2?.18:0))},{closed:!0,crisp:!0,jitter:.03}),t.surf(40,1,(e,t)=>{let n=Math.round(e*40)%40,r=n/40*B;return t?[0,80,0]:[Math.sin(r)*12,88+o[n%5]*90,Math.cos(r)*12]},`#9aaac8`,{closed:!0});for(let n=0;n<5;n++){let r=-.9+n*.45;t.blob(9+K(n)*5,e.night?`#8f9ac8`:`#ffffff`,{at:[Math.sin(r)*98,24+K(n*4)*9,Math.cos(r)*88],s:[2.6,.42,1],smooth:!0,seed:n,top:`#ffffff`,detail:1})}return t}},r0=`#ffc83a`,i0=`#fff6fb`,a0=[`#ff5f8f`,`#ffd84a`,`#5fd7b0`,`#7ab8ff`,`#c79bff`,`#ff9a4a`],o0=new en({vertexColors:!0,side:2});o0.userData.shared=!0;var s0=new en({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,side:2});s0.userData.shared=!0;function c0(e,t,n,r,i,a,o,s,c=0,l=3,u=1.3){let d=new G;d.spin([[r*1.06,0],[r,i*.12],[r*.95,i-.9],[r*1.22,i-.2],[r*1.22,i+.5],[r*1.05,i+.5]],12,(e,t)=>t>.4&&t<.6?V(s,`#c9b8d8`,.35):Math.floor(e*12)%2?s:V(s,`#d8cce6`,.35),{crisp:!0}),d.spin([[r*1.38,i+.35],[r*.82,i+.35+o*.34],[r*.36,i+.35+o*.7],[0,i+.35+o]],12,(e,t)=>V(Math.floor(e*12)%2?a:H(a,.05),U(a,.1),t*.8),{crisp:!0}).ball(r*.12,r0,{at:[0,i+.4+o,0],detail:0});for(let e=0;e<l;e++){let t=e/l*B*.5-.5,n=i*(.45+.16*e),a=+r;d.put(new G().extrude([[-.32,-.6],[.32,-.6],[.32,.3],[0,.75],[-.32,.3]],.12,`#b9a8c8`,{s:1.35}).extrude([[-.32,-.6],[.32,-.6],[.32,.3],[0,.75],[-.32,.3]],.2,`#ffdf9a`,{glow:u}),{at:[Math.sin(t)*a,n,Math.cos(t)*a],rot:[0,t*180/Math.PI,0],s:Math.min(1.3,r*.42)})}e.put(d,{at:[t,c,n]})}var l0=(e,t,n,r,i,a,o)=>{let s=Math.hypot(r-t,i-n),c=Math.max(2,Math.round(s/1.6));for(let s=0;s<c;s++){let l=(s+.5)/c;e.box(Math.abs(r-t)>.1?.85:.7,.8,Math.abs(i-n)>.1?.85:.7,o,{at:[W(t,r,l),a,W(n,i,l)]})}},u0=(e,t,n,r,i=6)=>{for(let a=0;a<=i;a++){let o=a/i;e.ball(r*(a%2?.85:1.1),`#ffffff`,{at:[W(t[0],n[0],o),W(t[1],n[1],o),W(t[2],n[2],o)],detail:0})}e.beam(t,n,r*.8,`#ffffff`,{seg:5})},d0=(e,t,n,r)=>e.spin([[t,0],[t*1.05,t*.3],[t*.75,t*1.1],[0,t*1.5]],7,(e,t)=>V(n,`#ffffff`,t*.5),{at:r}),f0={castle(e){let t=new G,n=e.c,r=`#fbf4ff`,i=`#d8cce8`,a=e.night?1.9:1.2,o=e.snow?`#ffffff`:`#7fcf5f`;t.surf(26,3,(e,t)=>{let n=e*B,r=[1,.95,.86,0][Math.round(t*3)],i=1+.05*Math.sin(n*5);return[Math.sin(n)*16.6*r*i,[0,1.4,2.4,2.5][Math.round(t*3)],Math.cos(n)*12.6*r*i]},(e,t)=>t<.3?`#8d8498`:t<.6?H(o,.12):o,{closed:!0,crisp:!0,jitter:.05});for(let[e,n,a,o]of[[-12,8,12,8],[-12,-7,12,-7],[-12,-7,-12,8],[12,-7,12,8]]){let s=Math.abs(a-e),c=Math.abs(o-n);t.box(Math.max(1.2,s),5.4,Math.max(1.2,c),i,{at:[(e+a)/2,5,(n+o)/2],top:r}),l0(t,e,n,a,o,8,r)}for(let[e,i]of[[-12,8],[12,8],[-12,-7],[12,-7]])c0(t,e,i,1.9,8,n,5.2,r,2.2,3,a);t.box(6.4,8,3,r,{at:[0,6.2,8.4],top:`#ffffff`}),l0(t,-3.2,9.7,3.2,9.7,10.5,r);for(let e of[-1,1])c0(t,e*3.6,9,1.25,9,n,3.8,r,2.2,1,a);t.extrude([[-1.7,0],[1.7,0],[1.7,2.4],[1,3.6],[0,4.1],[-1,3.6],[-1.7,2.4]],.2,`#5a3a2a`,{at:[0,2.4,9.95]});for(let e=-1;e<=1;e++)t.box(.12,3.6,.1,r0,{at:[e*.8,4.1,10.08]});t.box(3.6,.35,4.4,`#8a5a3a`,{at:[0,1.9,12],rot:[14,0,0]}),t.extrude(l_(1),.2,r0,{at:[0,8.8,10],glow:1.2}),t.taper(13,9,12,8.4,13,i,{at:[0,8.8,-1.4],top:r}),s1(t,e,12.4,8.8,5.5,8.6,4,3,2,{cz:-1.4,lit:.9,fill:[.32,.55],glow:a,warm:[`#ffdf9a`,`#ffd07a`]}),l0(t,-6,2.9,6,2.9,15.6,r),c0(t,-6.4,-1.4,2,20,n,7.6,r,2,4,a),c0(t,6.4,-2,2.1,17,n,7,r,2,4,a),c0(t,3.4,-3.6,1.5,25,n,6.4,r,2,3,a),c0(t,-2.6,1.2,1.4,17.5,n,5.4,r,2,3,a),c0(t,0,-2,2.9,28.4,n,11.6,r,2.2,5,a),t.cyl(1.7,1.7,.4,r0,{at:[0,13.2,3],rot:[90,0,0],seg:16}).disc(1.4,`#fffbe8`,{at:[0,13.2,3.22],seg:16,glow:1.1}).beam([0,13.2,3.27],[0,14.2,3.27],.08,`#3a2a4a`).beam([0,13.2,3.27],[.7,12.8,3.27],.08,`#3a2a4a`);for(let e of[-1,1])t.extrude([[-.7,0],[.7,0],[.7,-4.6],[0,-5.6],[-.7,-4.6]],.08,dm(n,-.05,.1),{at:[e*4.4,14,3.05]}).extrude(l_(.45),.06,r0,{at:[e*4.4,11.8,3.14]});for(let[n,r,i]of[[-8,10.4,1],[7.6,10.6,1.2],[-14.6,3,1],[14.8,1,1.1],[10,10.4,.8],[-10.4,10.3,.7]])t.blob(i,`#3f8a45`,{at:[n,2.4+i*.5,r],top:e.snow?`#ffffff`:`#8fdc6a`,seed:n});let s=[[0,42.4,-2,1.9],[-6.4,29.9,-1.4,1.4],[6.4,26.2,-2,1.4],[3.4,33.6,-3.6,1.2]].map(([e,n,r,i],a)=>(t.beam([e,n,r],[e,n+i*1.5,r],.07,r0),rg(lh(i*1.5,i*.8,a%2?`#ff5f8f`:r0,{taper:1}),e,n+i*1.5,r)));return J(q(t.build(),...s),()=>{},0)},candycane(e){let t=new G,n=e.lod?6:10,r=e.lod?9:26,i=e.o.color??`#e8283a`,a=(i,a,o,s,c)=>{let l=new G,u=1.05,d=5.7+Math.PI*u,f=Array.from({length:r+1},(e,t)=>({at:(e=>e<5.7?[0,e,0]:[u-Math.cos((e-5.7)/u)*u,5.7+Math.sin((e-5.7)/u)*u,0])(t/r*d*1.04>d?d:t/r*d),r:.42}));if(f.push({at:[f[r].at[0],f[r].at[1]-.12,0],r:.3}),l.loft(f,n,e=>e<.5?c:e>.7&&e<.8?`#6fd3a0`:`#ffffff`,{crisp:!0,twist:-3.2}),!e.lod)for(let e of[-1,1])l.loft([{at:[0,3.2,.42],r:.08},{at:[e*.45,3.5,.5],r:[.3,.12]},{at:[e*.85,3.35,.46],r:[.34,.1]},{at:[e*.9,3.2,.44],r:.05}],5,`#2fb573`).beam([0,3.2,.44],[e*.4,2.4,.46],.09,`#23955c`);e.lod||l.ball(.2,r0,{at:[0,3.2,.5]}),t.put(l,{at:[i,0,a],s:o,rot:[0,s,i*-3]})};return a(-.7,0,1.12,0,i),e.lod||(a(.95,.4,.56,14,`#ff7ab8`),t.blob(1,`#e9f3ff`,{at:[-.3,0,.1],s:[1.4,.22,.9],top:`#ffffff`}),d0(t,.28,`#5fd7b0`,[.15,.1,.65])),t},lollipop(e){let t=new G,n=e.lod&&!e.o.color?a0[Math.floor(e.rng()*6)]:e.c,r=V(n,`#ffffff`,.86),i=(n,i,a,o,s,c)=>{let l=new G,u=e.lod?10:30,d=e.lod?2:6;l.beam([0,0,0],[0,a,0],.11,`#ffffff`,{seg:6});for(let e of[1,-1])l.surf(u,d,(t,n)=>{let r=(t+n*.55)*B,i=o*n;return[Math.cos(r)*i*e,a+Math.sin(r)*i,e*.38*Math.sqrt(Math.max(0,1-n*n*.98))]},e=>{let t=e*5%1;return t<.45?s:t<.62?V(s,`#ffffff`,.5):r},{closed:!0,flip:!0,crisp:!0});if(e.lod||l.torus(o*.985,.1,V(s,`#ffffff`,.25),{at:[0,a,0],seg:28,tubeSeg:5}),!e.lod)for(let e of[-1,1])l.loft([{at:[0,a-o-.35,.12],r:.06},{at:[e*.4,a-o-.1,.2],r:[.26,.1]},{at:[e*.75,a-o-.3,.16],r:[.28,.08]},{at:[e*.8,a-o-.4,.14],r:.04}],5,`#7ab8ff`);t.put(l,{at:[n,0,i],rot:[0,c,n*-2.5]})};return i(-.25,0,5.9,1.95,n,0),e.lod||(i(1.25,.5,2.7,.8,`#5fd7b0`,-14),i(-1.5,.5,2,.62,`#ffb347`,16)),t},donut(e){let t=new G,n=e.lod&&!e.o.color?a0[Math.floor(e.rng()*6)]:e.c,r=e.lod?12:32,i=e.lod?6:12,a=(e,t,n=1.4)=>[Math.cos(e)*(3.05+Math.cos(t)*n),4.45+Math.sin(e)*(3.05+Math.cos(t)*n),Math.sin(t)*n];if(t.surf(r,i,(e,t)=>a(e*B,t*B),(e,t)=>V(`#b8702f`,`#f0b868`,.5+.5*Math.cos(t*B)),{closed:!0,smooth:!e.lod}),t.surf(r,e.lod?2:7,(e,t)=>{let n=e*B,r=.95+.17*Math.sin(n*7)+.09*Math.sin(n*11+1),i=W(Math.PI/2-r,Math.PI/2+r*1.02,t);return a(n,i,1.4+(t<.01||t>.99?0:.15))},(e,t)=>V(dm(n,-.08,.1),n,Math.sin(t*Math.PI)),{closed:!0,smooth:!e.lod}),!e.lod){for(let e=0;e<44;e++){let n=a(K(e)*B,Math.PI/2+(K(e*3+1)-.5)*1.5,1.5999999999999999);t.box(.12,.4,.12,a0[e%6],{at:n,rot:[K(e*5)*40-20,0,K(e*7)*360]})}t.blob(1.6,n,{at:[0,0,0],s:[1.6,.18,.9],top:U(n,.1)}),d0(t,.5,`#5fd7b0`,[-3,0,.9]),d0(t,.38,`#ffd84a`,[3.1,0,1])}return t},cake(e){let t=new G,n=new G,r=(e,n,r,i,a,o)=>{t.spin([[n,e],[n,e+r*.42],[n,e+r*.5],[n,e+r*.58],[n,e+r]],28,(e,t)=>t<.25?i:t<.75?`#fff4e0`:i,{crisp:!0}),t.surf(56,3,(t,i)=>{let a=Math.round(t*28*2)%56,s=t*B,c=i?0:(.32+.5*K(Math.floor(a/2)+o)*(a%2?1:.35))*r,l=[n+.16,n+.2,n+.05,0][Math.round(i*3)],u=[e+r-c,e+r-.05,e+r+.16,e+r+.18][Math.round(i*3)];return[Math.sin(s)*l,u,Math.cos(s)*l]},a,{closed:!0})};t.spin([[7,0],[7.05,.25],[6.5,.4],[0,.4]],32,(e,t)=>t<.4?r0:`#ffffff`,{crisp:!0}),r(.4,5.6,3.4,`#f0c27a`,`#ff9ec4`,1),r(3.9,3.9,2.8,`#e8a8c0`,i0,40),r(6.8,2.4,2.2,`#f0c27a`,`#8fe0cf`,80);let i=(e,n,r,i)=>{t.spin([[0,0],[.42,.42],[.46,.66],[0,.86]],7,(e,t)=>t>.66?`#4fae45`:Math.floor(e*7+t*9)%3?`#e8232f`:`#ff5a55`,{at:[e,n+.85*i,r],rot:[180,0,0],s:i})};t.ring(12,(e,n,r,a)=>{n%2?i(r(4.8),4.02,a(4.8),1.1):t.spin([[.55,0],[.5,.35],[0,.85]],7,`#ffffff`,{at:[r(4.8),3.95,a(4.8)]})}),t.ring(9,(e,n,r,i)=>{t.ball(.34,a0[n%6],{at:[r(3.2),7,i(3.2)]})}),t.ring(16,(e,n,r,i)=>{t.ball(.26,n%2?`#ffffff`:`#ffe07a`,{at:[r(5.75),.65,i(5.75)],detail:0})}),t.ring(18,(e,n,r,i)=>{t.box(.12,.42,.12,a0[n%6],{at:[r(4.06),5+K(n)*.9,i(4.06)],rot:[0,n*20,40+n*50]})}),Array.from({length:5},(e,t)=>{let n=t/5*B;return[Math.sin(n)*1.45,Math.cos(n)*1.45]}).forEach(([e,r],i)=>{t.surf(6,5,(t,n)=>[e+Math.sin((t+n)*B)*.17,9.1+n*1.9,r+Math.cos((t+n)*B)*.17],e=>e<.5?a0[i]:`#ffffff`,{closed:!0,crisp:!0}).beam([e,11,r],[e,11.25,r],.03,`#3a2a2a`),n.spin([[0,0],[.24,.32],[.16,.7],[0,1.15]],6,(e,t)=>V(`#ff8a1f`,`#fff2a0`,1-t),{at:[e,11.2,r],glow:2.4})}),i(0,9.1,0,1.5);let a=n.build();return J(q(t.build(),a),e=>{let t=1+Math.sin(e*11)*.05+Math.sin(e*17.3)*.04;a.scale.set(1,t,1),a.position.y=11.2*(1-t),a.rotation.y=Math.sin(e*5)*.03},e.rng()*9)},gingerbread(e){let t=new G,n=`#b8713a`,r=`#ffffff`;t.surf(20,1,(e,t)=>{let n=e*B,r=t?0:1+.06*Math.sin(n*6);return[Math.sin(n)*5.1*r,t?.35:0,Math.cos(n)*4.6*r]},r,{closed:!0}),t.box(7,4,5.6,n,{at:[0,2.2,-.2],top:U(n,.05)}).extrude([[-3.5,0],[3.5,0],[0,4]],5.5,n,{at:[0,4.2,-.2],top:U(n,.08)}),t.gable(8.7,4.9,6.8,`#8a4a26`,{at:[0,3.95,-.2],th:.5}).gable(8.3,4.75,6.5,`#fff6fa`,{at:[0,4.3,-.2],th:.3});let i=Math.hypot(4.15,4.75),a=Math.atan2(4.75,4.15);for(let e of[-1,1])for(let n=0;n<4;n++)for(let r=0;r<4;r++){let o=.9+n*1.35,s=e*(4.15-Math.cos(a)*o),c=4.36+Math.sin(a)*o;o<i&&t.put(d0(new G,.34,a0[(n+r*2)%6],[0,0,0]),{at:[s,c,-2.7+r*1.7],rot:[0,0,-e*a*180/Math.PI]})}u0(t,[-4.3,4.05,3.15],[0,9,3.15],.3,8),u0(t,[4.3,4.05,3.15],[0,9,3.15],.3,8);for(let e of[-1,1])for(let n=0;n<8;n++)t.cone(.2,.55+.35*K(n+e),r,{at:[e*4.25,3.75,-3+n*.85],rot:[180,0,0],seg:5});t.extrude([[-.9,0],[.9,0],[.9,1.9],[0,2.7],[-.9,1.9]],.25,`#5b2f1c`,{at:[0,.35,2.68]}).ball(.13,r0,{at:[.55,1.5,2.88]});for(let e of[-.42,.42])for(let n of[.9,1.8])t.rbox(.62,.7,.1,`#7d4428`,{at:[e,n,2.84],r:.05});t.torus(.8,.17,r,{at:[0,6,2.65],seg:14,tubeSeg:5}).disc(.75,`#ffd98a`,{at:[0,6,2.68],seg:14,glow:1.35}).box(1.4,.1,.1,r,{at:[0,6,2.72]}).box(.1,1.4,.1,r,{at:[0,6,2.72]});for(let e of[-1,1]){t.rbox(1.3,1.3,.14,r,{at:[e*2.2,2.4,2.64],r:.06}).quad(1,1,`#ffd98a`,{at:[e*2.2,2.4,2.73],glow:1.35}).box(1.1,.09,.1,r,{at:[e*2.2,2.4,2.74]}).box(.09,1.1,.1,r,{at:[e*2.2,2.4,2.74]}),t.surf(6,9,(t,n)=>[e*3.6+Math.sin((t+n*1.7)*B)*.26,n*4,2.85+Math.cos((t+n*1.7)*B)*.26],e=>e<.5?`#e8283a`:`#ffffff`,{closed:!0,crisp:!0});for(let n=0;n<3;n++)t.ball(.2,a0[n+(e>0?2:0)],{at:[e*1.25,.9+n*.75,2.72],detail:1})}t.rbox(1.2,2.6,1.2,`#9a5628`,{at:[-2.3,7.8,-1.2],r:.1}).blob(.85,r,{at:[-2.3,9.2,-1.2],s:[1,.4,1]});for(let e=0;e<4;e++)t.spin([[.42,0],[.42,.14],[0,.18]],8,a0[e],{at:[Math.sin(e*2)*.25,.28-e*.04,3.3+e*.55]});t.put(new G().ball(.42,n,{at:[0,1.55,0],s:[1,1,.5],detail:2}).rbox(.62,.8,.3,n,{at:[0,.85,0],r:.12}).beam([-.75,1.2,0],[.75,1.2,0],.17,n,{seg:5}).beam([-.2,.6,0],[-.35,0,0],.17,n,{seg:5}).beam([.2,.6,0],[.35,0,0],.17,n,{seg:5}).ball(.07,r,{at:[-.15,1.62,.22],detail:0}).ball(.07,r,{at:[.15,1.62,.22],detail:0}).ball(.09,`#e8283a`,{at:[0,1.02,.17],detail:0}).ball(.09,`#5fd7b0`,{at:[0,.75,.17],detail:0}),{at:[2.7,.2,3.7],rot:[0,-12,0]});for(let[e,n,i]of[[-4,3.2,`#ff5f8f`],[-3.2,3.8,`#7ab8ff`]])t.beam([e,0,n],[e,1.5,n],.06,r).ball(.46,i,{at:[e,1.75,n],s:[1,1,.45],top:U(i,.15),detail:2});return t},haunted(e){let t=new G,n=`#5a4a6e`,r=`#3f3452`,i=`#2a2440`,a=`#8a7a9c`,o=`#d6ff5a`;new G;let s=(e,o,s,c,l,u,d,f=1)=>{let p=new G;p.box(s,c,l,r,{at:[0,c/2,0],top:n});for(let e=1;e<c/.9;e++)p.box(s+.05,.05,l+.05,r,{at:[0,e*.9,0]});for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]])p.box(.32,c,.32,a,{at:[e*s/2,c/2,t*l/2]});p.eaves(s+f*2,l+f*2,d,s*.16,l*.1,i,{at:[0,c,0],lift:.4,edge:`#1a1630`,under:`#4a3f5c`,seg:3,rows:3}),t.put(p,{at:[e,.6,o],rot:[0,0,u]})};t.box(19,.7,13.6,`#4a4654`,{at:[0,.35,0],top:`#6a6474`}),s(0,0,11,8,9,0,5),s(6.6,1.2,5.6,11.4,6,-2.5,6,.9),s(-6.4,.6,4.6,6.4,6.6,1.5,3.8,.8);let c=new G;c.taper(3.8,3.8,3.4,3.4,7.4,r,{at:[0,3.7,0],top:n}).spin([[3.3,7.2],[1.7,9],[.95,11.4],[.42,13.6],[0,15.6]],6,(e,t)=>Math.floor(e*6)%2?i:V(i,`#4a3f6a`,.5+t*.3),{crisp:!0}).torus(.4,.08,r0,{at:[0,16,0],arc:260,seg:9,tubeSeg:4}),t.put(c,{at:[-2.4,8.4,-1.2],rot:[0,0,5]});let l=(e,n,r,s,c,l=0,u=!1)=>{t.put(new G().extrude([[-.62,-.95],[.62,-.95],[.62,.6],[0,1.25],[-.62,.6]],.16,a),{at:[n,r,s],s:c,rot:[0,0,l]}),e.put(new G().extrude([[-.45,-.8],[.45,-.8],[.45,.5],[0,.98],[-.45,.5]],.1,o,{glow:1.7,top:`#ffb52a`}),{at:[n,r,s+.08*c],s:c,rot:[0,0,l]}),t.put(new G().box(.08,1.8,.06,i).box(.95,.08,.06,i),{at:[n,r,s+.16*c],s:c,rot:[0,0,l]}),u&&t.put(new G().box(1.7,.24,.08,`#8a6a4a`,{rot:[0,0,24]}).box(1.7,.24,.08,`#a07a54`,{at:[0,0,.05],rot:[0,0,-18]}),{at:[n,r,s+.2*c],s:c})},u=new G,d=new G;l(u,-3.4,6.3,4.6,1.15),l(u,0,6.5,4.6,1.15),l(d,3,6.3,4.6,1.05,0,!0),l(u,-3.4,2.9,4.6,1.1,0,!0),l(d,6.7,4,4.3,1.2,-2.5),l(u,6.95,9,4.25,1.25,-2.5),l(d,-6.5,4,4,1.05,1.5),l(d,-2.9,12.9,.72,1.15,5),t.extrude([[-1.4,0],[1.4,0],[1.4,2.5],[0,3.6],[-1.4,2.5]],.4,a,{at:[0,.7,4.6]}).extrude([[-1.05,0],[1.05,0],[1.05,2.3],[0,3.1],[-1.05,2.3]],.5,`#251c30`,{at:[0,.7,4.62]});for(let e=0;e<4;e++)t.cone(.2,.5,`#f4ecd8`,{at:[-.75+e*.5,3+(e===1||e===2?.3:0),4.92],rot:[180,0,0],seg:4});for(let e=0;e<3;e++)t.box(3.4-e*.3,.24,.6,`#7a7484`,{at:[0,.12+e*.24,6.9-e*.55]});for(let e=0;e<17;e++){let n=-9.6+e*1.2;Math.abs(n)<1.7||t.beam([n,0,7.6],[n+(K(e)-.5)*.25,1.9+K(e*3)*.3,7.6],.07,`#1f1b2c`).cone(.12,.3,`#1f1b2c`,{at:[n+(K(e)-.5)*.25,2.2+K(e*3)*.3,7.6],seg:4})}for(let e of[-1,1])t.box(8,.1,.08,`#1f1b2c`,{at:[e*5.7,1.2,7.6]}).rbox(.8,2.6,.8,`#5a5464`,{at:[e*1.8,1.3,7.6],r:.1}).ball(.34,o,{at:[e*1.8,2.95,7.6],glow:1.8,detail:1});t.loft([{at:[9.4,0,5],r:.4},{at:[9.2,2.2,5],r:.24},{at:[9.8,4.2,5],r:.13},{at:[9.3,5.9,5],r:.02}],5,`#3a3040`).beam([9.3,2.6,5],[8,4.2,5.2],.1,`#3a3040`,{w2:.02}).beam([9.6,3.6,5],[10.8,5,4.8],.08,`#3a3040`,{w2:.02});let f=new G;f.ball(.22,`#1d1828`,{s:[.8,1.1,.8]}).cone(.07,.2,`#1d1828`,{at:[-.09,.26,0],seg:3}).cone(.07,.2,`#1d1828`,{at:[.09,.26,0],seg:3});for(let e of[-1,1])f.extrude([[0,.1],[.6,.32],[1.15,.12],[.95,-.14],[.7,-.02],[.5,-.22],[.28,-.05],[0,-.15]],.03,`#2b2238`,{s:[e,1,1]});let p=tg(f.geometry(),7,{bound:[0,17,2,15],shadow:!1}),m=u.build(),h=d.build(),g=[1.35,.75,1.1,.6,1.5];return J(q(t.build(),m,h,p),e=>{let t=Math.sin(e*9)*Math.sin(e*5.3)*Math.sin(e*2.1);m.visible=t>-.45,h.visible=Math.sin(e*7.1+2)*Math.sin(e*3.7)>-.6;for(let t=0;t<7;t++){let n=e*(.55+t%3*.1)+t*.9,r=5.5+t%4*1.6,i=g[t%5];eg(p,t,Math.sin(n)*r-1.5,16.5+t%4*1.7+Math.sin(e*2+t)*.8,Math.cos(n)*r*.7+1,0,n+Math.PI/2,Math.sin(e*13+t*2)*.4,i,i*(.75+.4*Math.sin(e*16+t)))}p.instanceMatrix.needsUpdate=!0},.6+e.rng()*4)},graves(e){let t=new G,n=e.theme===`horror`?`#8a9490`:`#a3a8ae`,r=H(n,.12),i=e.snow?`#ffffff`:`#6f8a4a`,a=(a,o,s,c,l,u)=>{let d=new G;d.rbox(1.35,.28,.7,r,{at:[0,.12,0],r:.06,top:n}),u===0?d.extrude([[-.5,0],[.5,0],[.5,1],[.35,1.32],[0,1.45],[-.35,1.32],[-.5,1]],.28,r,{at:[0,.22,0],top:n,bevel:.03}).text(`RIP`,.36,`#4a4f55`,{at:[0,1.05,.18]}):u===1?d.box(.3,1.55,.26,r,{at:[0,.98,0],top:n}).box(1,.28,.26,n,{at:[0,1.25,0]}):d.extrude([[-.48,0],[.48,0],[.5,.65],[.2,.8],[.05,.62],[-.18,1.05],[-.48,.98]],.26,r,{at:[0,.22,0],top:n}).box(.7,.24,.42,n,{at:[.72,.16,.4],rot:[0,25,8]}),e.lod||d.blob(.24,H(i,.08),{at:[-.4,.3,.3],s:[1.3,.5,.8],top:i,seed:a,detail:0}),t.put(d,{at:[a,0,o],s,rot:[0,c,l]}),e.lod||t.blob(.8,`#4a3a30`,{at:[a,0,o+1.25],s:[.8,.26,1.3],top:e.snow?`#ffffff`:`#6a5444`,seed:o+a,floor:0})};if(e.lod)return a(0,0,1.2,(e.rng()-.5)*30,(e.rng()-.5)*14,Math.floor(e.rng()*3)),t;a(-2.5,-.6,1.2,6,-5,0),a(-.7,-1,1.15,-4,3,1),a(1.05,-.5,1.1,5,8,0),a(2.8,-.9,1.05,-8,-4,2),t.beam([1.1,.1,.85],[1.1,.62,.8],.1,`#9ac48a`,{seg:5}).box(.3,.26,.12,`#9ac48a`,{at:[1.1,.78,.8]});for(let e=0;e<4;e++)t.beam([1+e*.07,.88,.8],[.93+e*.12,1.16-Math.abs(e-1.5)*.05,.86],.034,`#9ac48a`,{seg:4});t.beam([.98,.72,.8],[.82,.9,.88],.036,`#9ac48a`,{seg:4});for(let[e,n]of[[-3.1,.55],[-.2,.35],[2.2,.35]])t.cyl(.09,.1,.32,`#f4ecd8`,{at:[e,.22,n],seg:6}).cone(.07,.24,`#ffb52a`,{at:[e,.5,n],seg:5,glow:2.2,top:`#fff2a0`});return gg(t,[-2.3,.35,.7],.2,`#c8b0ff`,.3,{rot:[40,0,0]}),t},pumpkin(e){let t=(t,n,r,i)=>{t.spin([[.16,.12],[.75,.02],[1.05,.34],[1.14,.8],[1.02,1.24],[.66,1.52],[.2,1.44],[0,1.36]].map(([e,t])=>[e*n,t*n]),i,e=>{let t=e*10%1;return V(H(r,.1),U(r,.05),Math.sin(t*Math.PI))},{wave:e=>.9+.13*Math.abs(Math.sin(e*Math.PI*10)),smooth:!e.lod,blend:!0}),t.loft([{at:[0,1.36*n,0],r:.17*n},{at:[.05*n,1.66*n,0],r:.11*n},{at:[.26*n,1.92*n,0],r:.09*n},{at:[.3*n,1.95*n,0],r:.02*n}],5,`#5f8a35`)},n=new G,r=`#ff8a1f`;if(e.lod)return t(n,1+e.rng()*.4,r,20),n;t(n,1.72,r,50);let i=new G,a=(e,t,n=.03)=>{let r=t/1.72,i=(r<.8?W(1.05,1.14,(r-.34)/.46):W(1.14,1.02,(r-.8)/.44))*1.72*1.035+n;return[Math.sin(e)*i,t,Math.cos(e)*i]},s=e=>{for(let t=1;t<e.length-1;t++){let[n,r,s]=[e[0],e[t],e[t+1]].map(([e,t])=>a(e,t)),c=new o;c.setAttribute(`position`,new st([...n,...r,...s],3)),c.computeVertexNormals(),i.add(c,`#ffd23a`,{glow:2.1})}let t=e.reduce((e,t)=>e+t[0],0)/e.length,r=e.reduce((e,t)=>e+t[1],0)/e.length,s=e.map(([e,n])=>[t+(e-t)*1.22+Math.sign(e-t)*.02,r+(n-r)*1.28+Math.sign(n-r)*.03]);for(let e=1;e<s.length-1;e++){let t=new o;t.setAttribute(`position`,new st([s[0],s[e],s[e+1]].flatMap(([e,t])=>a(e,t,0)),3)),t.computeVertexNormals(),n.add(t,`#7a3208`)}};for(let e of[-1,1]){let t=[[e*.2,1.5],[e*.66,1.62],[e*.36,2.1]];s(e>0?t:t.reverse())}s([[-.1,1.34],[.1,1.34],[0,1.56]]);let c=[],l=[];for(let e=0;e<=8;e++){let t=W(-.72,.72,e/8),n=e/8*2-1;c.push([t,1.06+n*n*.24-(e%2?.13:0)]),l.push([t,.6+n*n*.62+(e%2?0:.13)])}for(let e=0;e<8;e++)s([l[e],l[e+1],c[e+1],c[e]]);let u=new G,d=new G;t(u,.72,`#ff9f3a`,20),t(d,.55,`#f2e2c4`,20),n.put(u,{at:[1.75,0,1.15],rot:[0,30,6]}).put(d,{at:[-1.7,0,1.35],rot:[0,80,-8]}),n.tube([[.2,2.5,.1],[1.2,2.7,.9],[1.9,1.5,.6],[2.1,.2,0],[1.6,.1,-1]],.05,`#5f8a35`,{seg:14,radial:4});for(let[e,t,r,i]of[[1.3,2.65,.9,20],[2.05,.9,.35,80],[-.5,2.62,.4,200]])n.surf(6,1,(e,t)=>{let n=e*B,r=t?Math.round(e*6)%2?.42:.24:0;return[Math.sin(n)*r,t?0:.08,Math.cos(n)*r]},`#6fa83f`,{closed:!0,both:!0,at:[e,t,r],rot:[20,i,10]});let f=i.build();return J(q(n.build(),f),e=>{f.scale.setScalar(1+.004*Math.sin(e*12)),f.visible=Math.sin(e*6.7)*Math.sin(e*4.1)*Math.sin(e*1.3)>-.75},e.rng()*9)},portal(e){let t=e.c,n=V(t,`#ffffff`,.5),r=dm(t,.05,0,.45),i=new G,a=new G,o=new G,s=new G,[c,l]=[`#4a4668`,`#8a86b4`];i.spin([[4.4,0],[4.3,.35],[3.6,.42],[3.5,.75],[0,.78]],16,(e,t)=>t<.5?c:Math.floor(e*16)%2?l:V(c,l,.7),{crisp:!0,s:[1,1,.42]});for(let e of[-1,1])i.spin([[.75,0],[.6,.4],[.42,.9],[.36,2.2],[0,3.1]],5,e=>Math.floor(e*5)%2?c:l,{at:[e*4.2,0,0]}).bulb(.3,n,[e*4.2,3.6,0],2.4);let u=(e,t,n,r,i,a=48)=>e.surf(a,1,(e,r)=>{let i=e*B,a=t+r*n;return[Math.cos(i)*a,Math.sin(i)*a,0]},r,{closed:!0,glow:i,flip:!0});u(a,4.05,.16,t,2.2),u(a,3.35,.09,n,2);for(let e=0;e<16;e++){let t=e/16*B,r=`ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊ`[e];a.put(new G().text(r,.55,n,{glow:2.1,res:14}),{at:[Math.cos(t)*3.76,Math.sin(t)*3.76,0],rot:[0,0,t*180/Math.PI-90]})}let d=(e,t,n,r,i)=>e.beam(t,n,r,i,{glow:2,seg:4}),f=(e,t,n,r,i,a=0)=>{for(let o=0;o<t;o++){let s=o/t*B+a,c=(o+r)/t*B+a;d(e,[Math.cos(s)*n,Math.sin(s)*n,0],[Math.cos(c)*n,Math.sin(c)*n,0],.045,i)}};f(o,6,3.3,2,r,Math.PI/2),u(o,1.85,.08,r,2),f(s,8,1.8,3,n),u(s,.75,.1,t,2.4,24);for(let e=0;e<6;e++){let t=e/6*B+Math.PI/2;o.put(new G,{}),u(o,0,0,r,1,3),o.disc(.2,n,{at:[Math.cos(t)*3.3,Math.sin(t)*3.3,.01],seg:8,glow:2.4})}let p=new G;for(let e=0;e<5;e++)p.surf(16,1,(t,n)=>{let r=t*4.2+e/5*B,i=.2+t*3.1,a=.1+.85*Math.sin(t*Math.PI),o=r+(n-.5)*a*.9;return[Math.cos(o)*i,Math.sin(o)*i,(e-2)*.03]},e=>V(n,t,e),{blend:!0,both:!1,glow:1.2});let m=new di(p.geometry(),s0),h=e=>e.build({ao:0,materials:{glow:o0}}),g=h(a),_=h(o),v=h(s),y=rg(q(g,_,v,m),0,5.35,0),b=tg(new G().bulb(.1,n,[0,0,0],2.4).geometry(),14,{mat:gp.glow,bound:[0,5,0,6],shadow:!1});return J(q(i.build(),y,b),e=>{g.rotation.z=e*.25,_.rotation.z=-e*.45,v.rotation.z=e*.9,m.rotation.z=-e*1.3;let t=1+Math.sin(e*2)*.015;y.scale.set(t,t,1);for(let t=0;t<14;t++){let n=(e*.22+K(t))%1,r=K(t*3)*B;eg(b,t,Math.cos(r)*3.6*(1-n*.4),.8+n*9,Math.sin(r)*1.4,0,e,0,Math.sin(n*Math.PI)*1.3+.01)}b.instanceMatrix.needsUpdate=!0},e.rng()*9)},island(e){let t=new G,n=e.snow?`#ffffff`:e.theme===`candy`?`#ffb8dc`:e.theme===`volcano`?`#6a5a58`:`#7ccb58`,[r,i]=e.theme===`candy`?[`#6b3820`,`#b9774a`]:[`#6b4a3a`,`#b08562`],a=e.lod?10:22,o=e=>1+.1*Math.sin(e*1.9)+.07*K(e*7),s=e.lod?5:12,c=e.lod?.42:1,l=11.5*c,u=[[.99,0],[1.03,-.9],[.86,-2.8],[.62,-5.4],[.36,-8.2],[.12,-10.9],[0,-11.5]];t.surf(a,6,(e,t)=>{let n=Math.round(e*a)%a,r=Math.round((1-t)*6),i=e*B,[d,f]=u[r],p=r?1+(K(n*3+r*11)-.5)*.24:1;return[Math.sin(i)*s*d*o(n)*p,l+(f+(r>1?(K(n+r*5)-.5)*1.4:0))*c,Math.cos(i)*s*.94*d*o(n)*p]},(e,t)=>t>.83?V(H(n,.14),i,.25):V(H(r,.06),i,t*1.05),{closed:!0,crisp:!0,jitter:.1}),t.surf(a,2,(e,t)=>{let n=Math.round(e*a)%a,r=e*B,i=[1,.7,0][Math.round(t*2)];return[Math.sin(r)*s*i*o(n),l+[0,.55,.9][Math.round(t*2)]*c,Math.cos(r)*s*.94*i*o(n)]},(e,t)=>t<.5?H(n,.04):n,{closed:!0,crisp:!0,jitter:.05});let d=(n,r,i)=>{t.beam([n,l+.3,r],[n,l+2.4*i,r],.2*i,`#7a5230`,{seg:5});let a=e.snow?`#5d9270`:e.theme===`candy`?`#ff8fc4`:`#4fa63d`;t.blob(1.5*i,H(a,.12),{at:[n,l+3.4*i,r],top:e.snow?`#ffffff`:U(a,.12),seed:n}).blob(.95*i,H(a,.1),{at:[n+.4*i,l+4.6*i,r],top:e.snow?`#ffffff`:U(a,.15),seed:r+3,detail:+!e.lod})};if(e.lod)return d(-1,.4,.9),t;d(-6.6,-1.8,1.35),d(-4.4,3.2,.95),d(6.2,-4.6,1.2),d(8,1.8,.85),t.box(4.2,2.8,3.4,`#fff4df`,{at:[.6,13.4,-1.6]}).extrude([[-2.1,0],[2.1,0],[0,2]],3.3,`#fff4df`,{at:[.6,14.8,-1.6]}).gable(5.2,2.5,4.3,`#e8604a`,{at:[.6,14.65,-1.6],th:.3}).box(.7,1.7,.7,`#a8604a`,{at:[1.7,16.6,-2.2]}).extrude([[-.5,0],[.5,0],[.5,1.3],[0,1.8],[-.5,1.3]],.15,`#8a5a34`,{at:[0,12.1,.12]}),t.quad(.9,.9,`#ffdf9a`,{at:[1.8,13.6,.12],glow:1.4}).disc(.4,`#ffdf9a`,{at:[.6,15.5,.08],glow:1.4,seg:10}).quad(1,.9,`#ffdf9a`,{at:[2.72,13.6,-1.6],rot:[0,90,0],glow:1.4}),t.surf(14,1,(e,t)=>{let n=e*B,r=t?0:1+.12*Math.sin(n*3);return[4.6+Math.sin(n)*2.6*r,12.42,5.6+Math.cos(n)*3.2*r]},`#4fc0ea`,{closed:!0,smooth:!0});for(let e=0;e<9;e++)gg(t,[-2.5+K(e)*5-e%3,12.75,4+K(e*3)*4],.26,mm[e%7],.4,{rot:[30,e*40,0]});for(let e=0;e<5;e++)t.rbox(.8,.12,.6,`#d8cbb4`,{at:[0+Math.sin(e)*.3,12.2-e*.02,1+e*.95],r:.05});for(let[e,a,o,s]of[[-10,5.4,3,1.5],[9.4,3.4,-2,1.1],[-7,1.6,-4,.9]])t.blob(s,r,{at:[e,a,o],top:i,cap:n,seed:e,rough:.22,jitter:.1});let f=new G;f.surf(6,20,(e,t)=>{let n=1-t,r=Math.min(1,n/.2),i=Math.max(0,n-.17)/.83;return[4.9+(e-.5)*(2+i*1.2),12.46-r*r*.55-i*10.8,8.4+r*3.9+Math.sqrt(i)*.9+Math.sin(e*9)*.1]},e=>Math.floor(e*6)%2?`#dff6ff`:`#9fdcf6`,{both:!0,crisp:!0});let p=new di(f.geometry(),m0),m=ng(6,{at:[5,1.4,13],rise:-1.5,size:1.3,spread:1.2,life:2.4}),h=q(t.build({ao:0}),p,m.mesh);return J(q(h),e=>{p0.value=e,m.update(e),h.position.y=Math.sin(e*.5)*.7,h.rotation.y=Math.sin(e*.13)*.06},e.rng()*9)},rainbowarc(e){let t=new G,n=new G;pm.forEach((e,n)=>{let r=43-n*1.35;t.surf(48,1,(e,t)=>{let n=(1-e)*Math.PI,i=r-1.35+t*1.36;return[Math.cos(n)*i,Math.sin(n)*i,0]},e,{flip:!0})});for(let e of[-1,1])for(let[t,r,i,a]of[[38.5,2.2,0,3.6],[35,1.7,.8,2.6],[42,1.6,.5,2.7],[39.8,4,-.5,2.5],[36.6,3.4,-.6,2.2]])n.blob(a,`#cfe0f5`,{at:[e*t,r,i],s:[1.1,.8,.6],top:`#ffffff`,smooth:!0,detail:2,rough:.05,range:[0,6],floor:-.7});let r=new di(t.geometry(),s0);return r.renderOrder=3,{object:q(r,n.build())}},planet(e){let t=e.c,n=new G,r=[H(t,.12),t,U(t,.12),t,V(t,`#fff0d0`,.6),H(t,.06),U(t,.06),V(t,`#fff0d0`,.35),H(t,.1),t,U(t,.1),H(t,.14)];n.surf(36,24,(e,t)=>{let n=e*B,r=(t-.5)*Math.PI;return[Math.sin(n)*Math.cos(r)*13.5,Math.sin(r)*13.5,Math.cos(n)*Math.cos(r)*13.5]},(e,t)=>{let n=t+Math.sin(e*B*3+t*14)*.012;return r[Math.min(11,Math.floor(n*12))]},{closed:!0,smooth:!0,crisp:!0}),n.put(new G().surf(18,3,(e,t)=>{let n=e*B;return[Math.cos(n)*3.4*t,Math.sin(n)*1.7*t,.35*(1-t*t)]},(e,n)=>n<.33?`#fff0d8`:n<.66?dm(t,-.05,.2,-.05):H(t,.1),{closed:!0,flip:!0,crisp:!0}),{at:[-4.4,-4.6,11.95],rot:[20,-20,0]});let i=new G,a=[[16,17.6,H(t,.05)],[17.8,19.6,V(t,`#ffffff`,.55)],[19.9,20.4,H(t,.1)],[20.6,22,V(t,`#ffffff`,.3)]];for(let[e,t,n]of a)i.surf(56,1,(n,r)=>{let i=n*B,a=W(e,t,r);return[Math.sin(i)*a,0,Math.cos(i)*a]},n,{closed:!0,both:!0});let o=n.build({ao:0}),s=new G().blob(2,`#8f8ba8`,{top:`#d6d3e6`,detail:2,rough:.05});for(let e=0;e<6;e++)s.disc(.3+K(e)*.35,`#7a7694`,{at:[Math.sin(e*1.1)*1.4,Math.cos(e*2.3)*1.2,1.55-e%3*.12],seg:8});let c=s.build({ao:0}),l=q(o,i.build({ao:0}));return l.rotation.z=.38,l.rotation.x=.2,J(q(rg(q(l,c),0,22,0)),e=>{o.rotation.y=e*.06;let t=e*.16+.7;c.position.set(Math.sin(t)*19.5,7.5+Math.sin(t)*4,Math.cos(t)*17)},e.rng()*20)},asteroid(e){let[t,n]=e.theme===`space`||e.theme===`cyber`?[`#4b4866`,`#9d99b8`]:[`#5a5058`,`#a89a94`],r=new G,i=e.rng()*50;if(e.lod)return r.blob(1.6,t,{at:[0,1.6,0],s:[1.25,.95,1],top:n,rough:.28,seed:i,jitter:.12});r.blob(3.9,t,{s:[1.18,.92,1.05],top:n,rough:.1,seed:i+3,detail:3,jitter:.09});for(let[e,i,a]of[[.3,.25,1.1],[-.9,-.2,.8],[1.5,.5,.75],[2.7,0,1],[4,.3,.9],[.7,-.75,.7],[-.3,.75,.9],[.5,1.2,.8],[-1.9,.4,.9]]){let o=new L(Math.sin(e)*Math.cos(i),Math.sin(i),Math.cos(e)*Math.cos(i)),s=new L(o.x/1.18,o.y/.92,o.z/1.05).normalize(),c=new _().setFromQuaternion(new k().setFromUnitVectors(new L(0,1,0),s)),l=[o.x*3.9*1.17,o.y*3.9*.91,o.z*3.9*1.04];r.put(new G().spin([[a*1.35,-.45],[a,.18],[a*.72,-.05],[0,-.22]],9,(e,r)=>r<.3?n:r<.66?t:H(t,.08),{crisp:!0}),{at:l,rot:[c.x*57.3,c.y*57.3,c.z*57.3]})}for(let[e,t,n,i]of[[2.4,2.7,1.4,-35],[2.9,2.3,1.7,-55],[1.9,3,1.9,-20]])r.cone(.3,1.5,`#7fe9ff`,{at:[e,t,n],rot:[30,0,i],seg:5,glow:1.5,top:`#ffffff`});let a=rg(r.build({ao:0}),0,4,0),o=new G;for(let[e,r,i,a]of[[-5,1.6,1.4,.5],[4.6,6.7,-1.5,.6],[-3.6,7,1.8,.36]])o.blob(a,t,{at:[e,r-4,i],top:n,seed:e,rough:.25});let s=rg(o.build({ao:0}),0,4,0);return J(q(a,s),e=>{a.rotation.set(e*.1,e*.17,0),s.rotation.y=e*.12},e.rng()*20)},station(e){let t=new G,n=`#eef1f8`,r=`#9aa3b8`,i=`#4a5270`,a=new G,o=new G;t.spin([[0,-10.5],[1.6,-10.2],[2.1,-9],[2.1,-4.4],[1.5,-4],[1.5,4],[2.3,4.4],[2.3,9.2],[1.2,10.2],[1.2,11.4],[0,11.5]],16,(e,t)=>{let i=Math.floor(t*10),a=Math.floor(e*16);return i===3||i===5?r:i===8||i===1?`#ff8a3a`:a%4==0?`#d3d9e8`:n},{crisp:!0,rot:[0,0,-90],at:[0,8,0]});for(let e=0;e<7;e++)t.disc(.32,`#bfeaff`,{at:[-8.4+e*.62,8.5,2.03],glow:1.8,seg:8}).disc(.36,`#bfeaff`,{at:[5+e*.6,8.5,2.22],glow:1.8,seg:8});for(let e of[-1,1])for(let n of[-1,1]){let a=e*14.2;t.beam([e*9,8,0],[e*19.6,8,0],.2,r);let o=n*6.6;t.rbox(5.2,.16,10,i,{at:[a,8,o],r:.05});for(let e=0;e<3;e++)for(let n=0;n<6;n++)for(let r of[1,-1])t.quad(1.5,1.42,(e+n)%2?`#2f5fd8`:`#3f78f0`,{at:[a-1.68+e*1.68,8+r*.1,o-4.05+n*1.62],rot:[-90*r,0,0],top:`#6fa8ff`});t.beam([a,8,0],[a,8,n*1.8],.16,r)}a.surf(40,6,(e,t)=>{let n=e*B,r=t*B;return[+Math.sin(r),Math.sin(n)*(6.4+Math.cos(r)*.9),Math.cos(n)*(6.4+Math.cos(r)*.9)]},(e,t)=>{let i=Math.floor(e*40),a=Math.floor(t*6);return i%10==0?`#ff8a3a`:a===0||a===5?`#ffffff`:a===2||a===3?r:n},{closed:!0,crisp:!0,flip:!0});for(let e=0;e<4;e++){let t=e/4*B;a.beam([0,0,0],[0,Math.sin(t)*6.4,Math.cos(t)*6.4],.32,n,{seg:6})}for(let e=0;e<20;e++){let t=(e+.5)/20*B;for(let e of[-1,1])a.box(.08,.5,.8,`#ffe6a0`,{at:[e*.98,Math.sin(t)*6.48,Math.cos(t)*6.48],rot:[-t*180/Math.PI,0,0],glow:1.8})}t.beam([-7,10,0],[-7,12.2,0],.16,r).spin([[.2,0],[1.2,.35],[2,1.1]],14,n,{at:[-7,12,0],rot:[30,0,-25],both:!0}).beam([-7,12.2,0],[-6.4,13.6,.8],.06,i).beam([7,10.2,0],[7,13.4,0],.1,r,{w2:.04}).rbox(1.6,1.8,1.6,r,{at:[7,5.2,0],r:.2}).spin([[.5,0],[.9,-.9]],10,i,{at:[7,4.3,0],both:!0});for(let e of[[20,8,0],[-20,8,0],[7,13.6,0],[-10.8,8,0]])o.bulb(.32,`#ff4a4a`,e,3);for(let e of[-1,1])o.bulb(.26,`#4dff9a`,[e*14.2,8.3,11.6],3).bulb(.26,`#4dff9a`,[e*14.2,8.3,-11.6],3);let s=rg(a.build({ao:0}),0,8,0),c=o.build(),l=q(t.build({ao:0}),s,c);return J(q(l),e=>{s.rotation.x=e*.22,c.visible=e%1.4<.7,l.position.y=Math.sin(e*.3)*.4},e.rng()*20)},cloud(e){let t=new G,n=e.theme===`sunset`?`#e88a9a`:e.night?`#3a4478`:e.theme===`candy`?`#ffc2de`:`#c3d7f0`,r=e.theme===`sunset`?`#ffe0b8`:e.night?`#8f9ad8`:`#ffffff`,i=[0,5.4],a=e.rng()*40;if(e.lod)return t.blob(2.2,n,{at:[0,1.5,0],s:[1.35,.85,1],top:r,range:i,seed:a,floor:-.6,rough:.09,smooth:!0,detail:2}).blob(1.5,n,{at:[2.4,1,.3],top:r,range:i,seed:a+1,floor:-.6,rough:.09,smooth:!0}).blob(1.4,n,{at:[-2.5,.95,.2],top:r,range:i,seed:a+2,floor:-.6,rough:.09,smooth:!0});for(let[e,o,s,c]of[[0,2.7,0,3],[3.3,2.1,.3,2.3],[-3.2,2.2,.2,2.4],[5.8,1.35,0,1.5],[-5.8,1.35,.1,1.55],[1.5,1.7,2,1.9],[-1.7,1.7,1.9,1.8],[1.4,3.9,-.6,1.8],[.4,1.7,-2.1,1.9]])t.blob(c,n,{at:[e,o,s],s:[1.12,.9,1],top:r,range:i,smooth:!0,detail:2,rough:.06,seed:e+a,floor:-.78,jitter:.01});return t},bigclock(e){let t=new G,n=`#d9b184`,r=`#a97c56`,i=`#3d5a78`,a=e.night?1.7:1.15;t.rbox(8.8,1,8.8,`#a59a90`,{at:[0,.5,0],r:.2,top:`#cfc6bb`}).box(6.4,14,6.4,r,{at:[0,8,0],top:n});for(let[e,r]of[[1,1],[-1,1],[1,-1],[-1,-1]])t.box(1.1,15,1.1,n,{at:[e*3,8.4,r*3],top:U(n,.08)}).spin([[.75,0],[.4,1.1],[0,2.4]],4,i,{at:[e*3.4,21.4,r*3.4],rot:[0,45,0]});for(let e of[2.2,6.6,11,15.2])t.rbox(7.2,.42,7.2,`#f0dcc0`,{at:[0,e,0],r:.1});s1(t,e,6.42,6.42,2.4,12.6,4,4,3,{fill:[.34,.7],lit:.5,glow:a}),t.box(7.6,5.8,7.6,r,{at:[0,18.4,0],top:n}).rbox(8.4,.5,8.4,`#f0dcc0`,{at:[0,15.6,0],r:.1}).rbox(8.4,.5,8.4,`#f0dcc0`,{at:[0,21.3,0],r:.1}),t.taper(7.4,7.4,3.2,3.2,2.4,i,{at:[0,22.7,0],top:U(i,.12)}).box(2.6,1.1,2.6,`#ffdf9a`,{at:[0,24.2,0],glow:a}).taper(3.3,3.3,.1,.1,2.4,i,{at:[0,25.6,0],top:U(i,.12)}).beam([0,26,0],[0,27.4,0],.07,r0).ball(.2,r0,{at:[0,27.4,0],detail:0}),t.extrude([[-1.1,0],[1.1,0],[1.1,1.7],[0,2.6],[-1.1,1.7]],.3,`#5a3a2a`,{at:[0,1,3.25]});let o=[],s=[];for(let e=0;e<4;e++){let n=e*90,r=new G;r.cyl(2.75,2.75,.3,r0,{rot:[90,0,0],seg:24}).disc(2.45,`#fffbe6`,{at:[0,0,.17],seg:24,glow:a});for(let e=0;e<12;e++){let t=e/12*B;r.box(e%3?.13:.24,e%3?.32:.52,.05,`#3a2a30`,{at:[Math.sin(t)*2.08,Math.cos(t)*2.08,.2],rot:[0,0,-t*180/Math.PI]})}t.put(r,{at:[Math.sin(n*Math.PI/180)*3.9,18.4,Math.cos(n*Math.PI/180)*3.9],rot:[0,n,0]})}let c=(e,t)=>{let n=new G;for(let e=0;e<4;e++)e*Math.PI/2;return n.extrude([[-t,-.35],[t,-.35],[t*.7,e*.8],[0,e],[-t*.7,e*.8]],.05,`#2a1c28`),n.geometry()},l=c(1.95,.1),u=c(1.3,.14),d=q();for(let e=0;e<4;e++){let t=e*Math.PI/2,n=q(),r=new di(l,gp.solid),i=new di(u,gp.solid);r.position.z=.06,n.position.set(Math.sin(t)*4.14,18.4,Math.cos(t)*4.14),n.rotation.y=t,n.add(r,i),d.add(n),o.push(r),s.push(i)}return J(q(t.build(),d),e=>{for(let t of o)t.rotation.z=-e*.35;for(let t of s)t.rotation.z=-e*.35/12-.9},3+e.rng()*60)}},p0={value:0},m0=new t({vertexColors:!0,transparent:!0,opacity:.86});m0.userData.shared=!0,m0.onBeforeCompile=e=>{e.uniforms.uF=p0,e.vertexShader=`varying vec3 vFp;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vFp = position;`),e.fragmentShader=`uniform float uF; varying vec3 vFp;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 float ff = sin(vFp.y * 2.2 + uF * 9.0 + sin(vFp.x * 5.0) * 1.5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), smoothstep(0.1, 0.9, ff) * 0.8); diffuseColor.a *= smoothstep(0.8, 5.0, vFp.y);`)};var h0=`#ff9aa8`,g0=`#ffc83a`,_0=`#2a2236`,ev=(e,t,n=.42)=>r=>{let i=Math.cos(r*B);return i<-n?t:i<-n+.3?V(e,t,.55):V(e,U(e,.07),Math.max(0,i))},tv=(e,t,n,r)=>{let i=tg(new G().ball(1,`#dff6ff`,{detail:0,glow:1}).geometry(),e,{mat:gp.glow,bound:[t[0],t[1]+r/2,t[2],n+r],shadow:!1});return{m:i,set(a){for(let o=0;o<e;o++){let e=K(o)*B,s=.4+.6*K(o*3),c=Math.max(0,4*a*(1-a))*r*s;eg(i,o,t[0]+Math.cos(e)*n*(.35+a)*s,t[1]+c,t[2]+Math.sin(e)*n*(.35+a)*s*.8,0,0,0,a>0&&a<1?.2*(1.1-a):1e-4)}i.instanceMatrix.needsUpdate=!0}}},nv={dino(e){let t=e.c,n=V(U(t,.2),`#fff2cf`,.5),r=new G,i=new G,a=H(t,.12),o=ev(t,n);r.loft([{at:[-12,3.2,.6],r:.05},{at:[-9.4,3.6,.3],r:.45},{at:[-6.4,5,0],r:[1.1,1]},{at:[-3.4,6.7,0],r:[2.3,2.1]},{at:[.2,7.2,0],r:[3,2.75]},{at:[3.4,7.6,0],r:[2.3,2.1]},{at:[5.2,8.7,0],r:[1.45,1.3]},{at:[5.9,9.6,0],r:[1.15,1.05]},{at:[6.3,10.1,0],r:.05}],14,o,{sub:2,smooth:!0});for(let[e,n,i]of[[-2.7,1.75,0],[2.9,1.6,.3],[-2.2,-1.75,.35],[3.3,-1.6,-.1]]){r.loft([{at:[e,6.6,n],r:[1.25,1]},{at:[e+.1,3.8,n*1.1],r:1},{at:[e+i*.6,1.2,n*1.12],r:.85},{at:[e+i*.6,.1,n*1.12],r:1.02}],9,(e,n)=>V(t,H(t,.07),n),{smooth:!0});for(let t=-1;t<=1;t++)r.ball(.24,`#fff4dc`,{at:[e+i*.6+.75,.2,n*1.12+t*.42],detail:0})}for(let[e,t,n]of[[-5.6,6.05,.5],[-3.8,8.5,.75],[-1.6,9.75,.9],[.7,10,.85],[2.7,9.5,.65]])for(let i of[-1,1])r.sphere(n,a,{at:[e,t-.35,i*n*.95],s:[1,.35,.8],rot:[i*35,0,0],seg:7,smooth:!0});for(let e=0;e<9;e++){let t=e/8,n=W(-8.6,4.6,t),i=4.3+5.9*Math.sin(Math.min(1,t*1.25+.05)*Math.PI*.56)+(t>.8?.4:0);r.cone(.36,.95,`#ff9a4a`,{at:[n,i+(t<.25?.1:.05),0],s:[1,1,.4],seg:5})}i.loft([{at:[-.7,-.9,0],r:[1.25,1.15]},{at:[.5,1.2,0],r:[.95,.88]},{at:[1.4,4,0],r:.72},{at:[2.2,6.8,0],r:.62},{at:[3,8.5,0],r:[.7,.62]}],12,o,{sub:2,smooth:!0}),i.loft([{at:[2.3,8.4,0],r:[.4,.4]},{at:[2.9,8.9,0],r:[.95,.85]},{at:[3.9,8.8,0],r:[.92,.82]},{at:[5,8.45,0],r:[.72,.74]},{at:[5.6,8.35,0],r:[.4,.45]},{at:[5.75,8.35,0],r:.02}],12,o,{smooth:!0});for(let e of[-1,1])i.eye(.3,{at:[3.6,9.35,e*.66],rot:[-10*e,e>0?18:162,0]}).sphere(.09,_0,{at:[5.42,8.72,e*.24],seg:5,smooth:!0}).sphere(.22,h0,{at:[4.2,8.62,e*.8],s:[1.2,.7,.4],seg:6,smooth:!0}).tube([[5.5,8.15,e*.36],[4.8,7.98,e*.68],[4.05,8.28,e*.86]],.05,_0,{seg:5,radial:3});i.beam([5.5,8.05,.1],[6.4,7.7,.25],.07,`#5a8a3a`).ball(.36,`#6fc04a`,{at:[6.5,7.7,.25],s:[1.4,.5,.9]}).ball(.28,`#8fd85f`,{at:[6.1,7.95,.05],s:[1.2,.5,.9]});let s=rg(i.build({ao:0}),5.4,9.2,0);return J(q(r.build(),s),e=>{s.rotation.z=Math.sin(e*.7)*.07-.02,s.rotation.y=Math.sin(e*.43)*.2},e.rng()*9)},elephant(e){let t=`#8d99b8`,n=new G,r=[new G,new G],i=new G,a=U(t,.08);n.loft([{at:[-3,3.1,0],r:.2},{at:[-2.6,3.4,0],r:[1.2,1.1]},{at:[-1.2,3.5,0],r:[1.65,1.5]},{at:[.5,3.4,0],r:[1.55,1.4]},{at:[1.5,3.75,0],r:[1.15,1.05]},{at:[2.2,4.1,0],r:.05}],14,ev(t,H(t,.03)),{sub:2,smooth:!0});for(let[e,r]of[[-2,.8],[.6,.78],[-1.8,-.8],[.8,-.78]]){n.loft([{at:[e,3,r],r:.62},{at:[e,1.4,r],r:.52},{at:[e,.05,r],r:.6}],9,(e,n)=>V(t,H(t,.06),n),{smooth:!0});for(let t=-1;t<=1;t++)n.ball(.13,`#fff4e4`,{at:[e+.5,.18,r+t*.28],detail:0})}n.sphere(1.35,t,{at:[2.1,4.55,0],s:[1,1.02,.98],seg:14,smooth:!0,top:a}).loft([{at:[-2.9,3.6,0],r:.1},{at:[-3.4,2.8,.1],r:.07},{at:[-3.4,2.1,.1],r:.05}],5,H(t,.04)).ball(.16,_0,{at:[-3.4,1.95,.1],s:[.8,1.4,.8]});for(let e of[-1,1])n.eye(.23,{at:[3.05,4.85,e*.78],rot:[0,e>0?48:132,0]}).sphere(.22,h0,{at:[3,4.35,e*.95],s:[.7,.6,.6],seg:6,smooth:!0}).loft([{at:[3,3.95,e*.55],r:.17},{at:[3.6,3.6,e*.7],r:.14},{at:[4.1,3.75,e*.72],r:.03}],6,`#fffaf0`);n.surf(10,8,(e,t)=>{let n=(e-.5)*2.5;return[-2+t*2.3,3.48+Math.cos(n)*1.74,Math.sin(n)*1.62]},(e,t)=>{let n=Math.floor(e*10),r=Math.floor(t*8);return n===0||n===9||r===0||r===7?g0:(n+r)%2?`#e8333f`:`#c8242f`},{crisp:!0,both:!0}),n.spin([[.85,0],[.72,.15],[0,1.25]],10,e=>Math.floor(e*10)%2?`#7a4dff`:g0,{at:[1.95,5.75,0],rot:[0,0,6],crisp:!0}).ball(.2,`#ffffff`,{at:[1.83,7,0]}),r.forEach((e,n)=>{let r=n?-1:1;e.surf(12,2,(e,t)=>{let n=e*B,i=t*(1.12+.12*Math.sin(n*2+.6));return[-.35+Math.cos(n)*i*.85,-.25+Math.sin(n)*i*1.08,r*(.62*t*.5+.5)]},(e,n)=>n<.5?h0:t,{closed:!0,both:!0,crisp:!0})}),i.loft([{at:[-.3,.25,0],r:.56},{at:[.45,-.2,0],r:.44},{at:[.85,-1.2,0],r:.33},{at:[1.3,-1.75,0],r:.27},{at:[1.9,-1.4,0],r:.23},{at:[2.1,-.75,0],r:.25}],9,(e,n)=>Math.floor(n*14)%2?t:H(t,.03),{sub:3,smooth:!0});let o=r.map((e,t)=>rg(e.build({ao:0}),1.75,4.8,t?-.85:.85)),s=rg(i.build({ao:0}),3.1,4.35,0);return J(q(n.build(),...o,s),e=>{let t=Math.sin(e*2.2)*.28;o[0].rotation.y=-.35+t,o[1].rotation.y=.35-t,s.rotation.z=Math.sin(e*1.1)*.16+.05,s.rotation.x=Math.sin(e*.8)*.12},e.rng()*9)},giraffe(e){let t=`#f5c04a`,n=`#b06a2a`,r=`#fff0cf`,i=new G,a=new G;i.loft([{at:[-1.75,4.2,0],r:.15},{at:[-1.4,4.4,0],r:[.68,.6]},{at:[-.2,4.6,0],r:[.85,.72]},{at:[.8,4.85,0],r:[.8,.62]},{at:[1.25,5.25,0],r:[.5,.42]},{at:[1.45,5.5,0],r:.05}],12,ev(t,r,.6),{sub:2,smooth:!0});for(let[e,n,a]of[[-1.25,.36,-.1],[.85,.34,.12],[-1.1,-.36,.12],[1,-.34,-.08]])i.loft([{at:[e,4.5,n],r:.32},{at:[e+a,2.3,n],r:.17},{at:[e+a*.6,.3,n],r:.15},{at:[e+a*.6,0,n],r:.2}],7,(e,n)=>n>.86?`#5a3a24`:n>.5?r:t,{sub:2,crisp:!0});let o=(e,t,r,i,a,o,s=0)=>e.surf(6,1,(e,n)=>{let r=e*B,i=n*a*(.8+.35*K(Math.round(e*6)%6+t*9));return[Math.cos(r)*i,Math.sin(r)*i,n?0:.03]},n,{closed:!0,flip:!0,at:[t,r,i],rot:[s,o,0]});for(let e of[1,-1])for(let[t,n,r]of[[-1.15,4.75,.26],[-.65,4.4,.24],[-.15,4.95,.28],[.4,4.5,.26],[.75,5.1,.24],[1.05,4.7,.17]])o(i,t,n,e*(.74-Math.abs(n-4.65)*.25),r,e>0?0:180,-(n-4.65)*45);a.loft([{at:[-.15,-.35,0],r:[.55,.44]},{at:[.35,.9,0],r:[.38,.32]},{at:[.75,2.4,0],r:.26},{at:[1.05,3.6,0],r:.24}],10,ev(t,r,.6),{sub:2,smooth:!0}).loft([{at:[.75,3.7,0],r:.1},{at:[1,3.85,0],r:[.36,.32]},{at:[1.45,3.75,0],r:[.3,.27]},{at:[1.95,3.5,0],r:[.24,.24]},{at:[2.15,3.42,0],r:.02}],10,(e,n)=>n>.62?r:t,{smooth:!0,sub:2});for(let e of[1,-1]){for(let[t,n,r]of[[.28,.5,.2],[.42,1.25,.19],[.66,1.9,.16],[.75,2.6,.15],[.94,3.15,.12]])o(a,t,n,e*(.41-n*.045),r,e>0?0:180);a.eye(.13,{at:[1.3,3.95,e*.24],rot:[0,e>0?15:165,0]}).beam([.95,4.1,e*.14],[.9,4.5,e*.17],.05,t,{seg:5}).ball(.1,n,{at:[.9,4.55,e*.17]}).cone(.13,.42,t,{at:[.78,4,e*.42],rot:[e*80,0,0],s:[1,1,.5],seg:5}).sphere(.03,_0,{at:[2.08,3.6,e*.1],seg:4})}for(let e=0;e<9;e++){let t=e/8;a.cone(.12,.3,`#8a5228`,{at:[W(-.25,.72,t)-.18+.05*Math.sin(t*3),W(.6,3.8,t),0],rot:[0,0,60],s:[1,1,.4],seg:4})}let s=new G().beam([0,0,0],[-.35,-1.2,0],.05,t).ball(.13,`#8a5228`,{at:[-.36,-1.32,0],s:[.8,1.6,.8]}),c=rg(a.build({ao:0}),1.05,5.35,0),l=rg(s.build({ao:0}),-1.75,4.5,0);return J(q(i.build(),c,l),e=>{c.rotation.z=Math.sin(e*.8)*.08-.02,c.rotation.y=Math.sin(e*.5)*.25,l.rotation.z=Math.sin(e*2.6)*.3,l.rotation.x=Math.cos(e*2.6)*.3},e.rng()*9)},penguin(e){let t=(e,t,n=!1)=>{let r=n?`#9aa8bd`:`#26324e`,i=new G;i.spin([[.18,.08],[.46,.22],[.52,.6],[.42,1.05],[.3,1.25]],12,e=>e<.17||e>.83?`#ffffff`:r,{smooth:!0,crisp:!0}).sphere(.4,r,{at:[0,1.45,0],seg:10,smooth:!0});for(let e of[-1,1])i.sphere(.2,`#ffffff`,{at:[e*.15,1.44,.24],s:[.95,1.15,.75],seg:7,smooth:!0}).sphere(.055,_0,{at:[e*.15,1.5,.385],seg:5,smooth:!0}).sphere(.17,`#ff9a2a`,{at:[e*.2,.06,.2],s:[1,.4,1.5],seg:6,smooth:!0}).loft([{at:[e*.4,1.12,0],r:[.06,.16]},{at:[e*.66,.8,.02],r:[.05,.17]},{at:[e*.74,.45,.04],r:.02}],6,r,{smooth:!0});return i.cone(.1,.28,`#ffae2a`,{at:[0,1.38,.46],rot:[90,0,0],seg:6,s:[1.3,1,.8]}),t&&i.torus(.33,.09,t,{at:[0,1.15,0],rot:[90,0,0],seg:12,tubeSeg:5}).box(.17,.42,.07,t,{at:[.2,.92,.42],rot:[-14,0,8]}),new G().put(i,{s:e}).build()},n=[[-1.9,-.2,1.05,18,`#e8332a`,!1],[-.65,.3,.95,-6,``,!1],[.35,.75,.55,4,`#ffd84a`,!0],[1.05,-.1,1.08,-14,`#2f8bff`,!1],[2.05,.6,.9,-28,``,!1]].map(([e,n,r,i,a,o])=>rg(t(r,a,o),e,0,n,i)),r=q(...n);return(e.snow||e.theme===`ocean`)&&r.add(new G().blob(2.9,`#cfe6f5`,{at:[0,-.1,.2],s:[1.1,.07,.62],top:`#ffffff`,rough:.1}).build()),J(r,e=>n.forEach((t,n)=>{let r=e*3+n*1.3;t.rotation.z=Math.sin(r)*.11,t.position.y=Math.abs(Math.sin(r))*.07+(n===2?Math.max(0,Math.sin(e*5))*.22:0)}),e.rng()*9)},whale(e){let t=e.c,n=`#f4f8ff`,r=new G,i=U(t,.1),a=(e,r)=>{let a=Math.cos(e*B);return a<-.35?Math.floor(e*40)%2&&r>.42?`#cfdcf0`:n:V(t,i,Math.max(0,a))};r.loft([{at:[-6.4,5.4,0],r:[1.3,1.05]},{at:[-3,4.9,0],r:[2.8,2.6]},{at:[2,4.5,0],r:[4,3.9]},{at:[7,4.4,0],r:[4.1,4.2]},{at:[10.6,4.4,0],r:[3.3,3.5]},{at:[12.9,4.5,0],r:[1.7,2]},{at:[13.6,4.6,0],r:.02}],24,a,{sub:2,smooth:!0,crisp:!0});for(let e of[-1,1]){r.eye(.52,{at:[9.6,5,e*3.78],rot:[0,e>0?22:158,0],look:[.3,.2]}).sphere(.6,h0,{at:[8.6,3.9,e*4.02],s:[1.1,.6,.3],seg:8,smooth:!0}).tube([[13.1,3.9,e*1.3],[11.6,3.3,e*2.9],[9.7,3.5,e*3.85],[8.8,4.3,e*4.12]],.09,_0,{seg:9,radial:4});for(let[n,i,a]of[[4.4,7.4,.35],[2.6,7.6,.24],[6,7.7,.22],[.6,6.7,.3],[-2,6.6,.2]])r.sphere(a,V(t,`#ffffff`,.55),{at:[n,i,e*Math.sqrt(Math.max(.2,16.81-(i-4.5)**2*1.02))*(n<1?.82:.98)],s:[1,1,.35],seg:6,smooth:!0})}r.sphere(.5,H(t,.1),{at:[7.2,8.5,0],s:[1.2,.3,1],seg:8,smooth:!0});let o=new G,s=[new G,new G];o.loft([{at:[-5.3,1.45,0],r:[.3,.5]},{at:[-2.2,.5,0],r:[.85,.7]},{at:[.8,-.1,0],r:[1.5,1.2]}],14,a,{sub:2,smooth:!0,crisp:!0});for(let e of[-1,1])o.loft([{at:[-4.6,1.3,e*.1],r:[.3,.6]},{at:[-6,1.9,e*1.9],r:[.26,1.15]},{at:[-7.4,2.4,e*3.6],r:[.14,.7]},{at:[-8,2.5,e*4.3],r:.03}],8,t,{smooth:!0,sub:2});s.forEach((e,r)=>{let i=r?-1:1;e.loft([{at:[0,0,0],r:[.9,.4]},{at:[-.9,-.5,i*1.7],r:[1.05,.28]},{at:[-2.4,-.9,i*3.4],r:[.7,.18]},{at:[-3.4,-1,i*4.2],r:.04}],8,e=>e>.3&&e<.7?n:t,{smooth:!0,sub:2})});let c=rg(o.build({ao:0}),-6.6,5.5,0),l=s.map((e,t)=>rg(e.build({ao:0}),4.4,2.6,t?-3.2:3.2)),u=tg(new G().ball(1,`#dff6ff`,{detail:0,glow:1}).geometry(),18,{mat:gp.glow,bound:[7.2,11,0,5],shadow:!1}),d=q(r.build({ao:0}),c,...l,u);return J(q(d),e=>{let t=e*1.1;c.rotation.z=Math.sin(t)*.2,l[0].rotation.x=Math.sin(t-.6)*.3,l[1].rotation.x=-Math.sin(t-.6)*.3,d.position.y=Math.sin(t-.4)*.9,d.rotation.z=Math.cos(t-.4)*.035,d.rotation.x=Math.sin(e*.4)*.05;for(let t=0;t<18;t++){let n=(e*.55+t/18)%1,r=K(t)*B;eg(u,t,7.2+Math.cos(r)*n*1.7-n*n*1.3,8.5+9.5*n*(1-n*.8)*.8,Math.sin(r)*n*1.7,0,0,0,.27*(1-n*.6))}u.instanceMatrix.needsUpdate=!0},e.rng()*20)},dolphin(e){let t=`#4f8fd0`,n=()=>{let e=new G;e.loft([{at:[-2.1,0,0],r:.1},{at:[-1.5,.08,0],r:[.3,.2]},{at:[-.4,.22,0],r:[.58,.48]},{at:[.7,.22,0],r:[.6,.52]},{at:[1.45,.12,0],r:[.42,.38]},{at:[1.75,0,0],r:[.17,.17]},{at:[2.2,-.05,0],r:[.1,.13]},{at:[2.3,-.05,0],r:.02}],12,e=>{let n=Math.cos(e*B);return n<-.3?`#f2f8ff`:n<.25?`#86b8e6`:t},{sub:2,smooth:!0,crisp:!0}),e.loft([{at:[.3,.7,0],r:[.42,.09]},{at:[-.25,1.15,0],r:[.2,.05]},{at:[-.6,1.3,0],r:.02}],6,t,{smooth:!0});for(let n of[-1,1])e.loft([{at:[.7,0,n*.4],r:[.26,.08]},{at:[.3,-.35,n*.85],r:[.2,.06]},{at:[-.05,-.5,n*1.05],r:.02}],6,t,{smooth:!0}).loft([{at:[-1.95,0,0],r:[.08,.16]},{at:[-2.35,.05,n*.45],r:[.07,.26]},{at:[-2.75,.1,n*.8],r:.02}],6,t,{smooth:!0}).sphere(.075,_0,{at:[1.42,.2,n*.37],seg:6,smooth:!0}).tube([[2.15,-.08,n*.1],[1.7,-.13,n*.22],[1.45,-.02,n*.34]],.02,_0,{seg:4,radial:3});return e.build({ao:0})},r=n(),i=n();i.scale.setScalar(.78);let a=new G,o=(e,t)=>a.surf(18,2,(n,r)=>{let i=n*B,a=[1.25,1,0][Math.round(r*2)]*(1+.05*Math.sin(i*4));return[e+Math.sin(i)*t*a,.08+(r===.5?.06:0),Math.cos(i)*t*a*.8]},(e,t)=>t<.5?`#e9fbff`:`#58bdea`,{closed:!0,crisp:!0});e.theme===`ocean`?(o(-2.9,.9),o(2.9,.9)):o(0,3.6);let s=tv(14,[2.9,.1,.3],1.1,1.8),c=tv(14,[-2.9,.1,.3],1.1,1.6),l=a.build({ao:0,shadow:!1}),u=(e,t,n,r)=>{let i=t*Math.PI;e.visible=t>.02&&t<.98,e.position.set(-Math.cos(i)*3.1,Math.sin(i)*r-.5,n),e.rotation.z=Math.PI/2-i};return J(q(l,r,i,s.m,c.m),e=>{let t=e%3.4/1.7,n=(e+1.25)%3.4/1.7;u(r,t,.45,4.2),u(i,n,-.75,3.2),s.set((t-.93)/.45),c.set((t+.1)/.45>0&&t<.35?(t+.1)/.45:0)},.9)},birds(e){let t=e.night?`#8f9ad8`:`#ffffff`,n=e.night?`#4a5490`:`#5a6480`,r=new G,i=new G;r.loft([{at:[-.85,0,0],r:[.03,.2]},{at:[-.4,0,0],r:[.12,.13]},{at:[.1,0,0],r:[.2,.19]},{at:[.5,.08,0],r:[.16,.15]},{at:[.72,.08,0],r:.03}],7,t).cone(.06,.22,`#ffb01f`,{at:[.8,.07,0],rot:[0,0,-90],seg:4}).ball(.03,_0,{at:[.55,.14,.13],detail:0}),i.surf(4,1,(e,t)=>{let n=e*1.35,r=W(.5,.12,e);return[(t-.5)*r-e*e*.35+.05,.12*Math.sin(e*2.4),n]},e=>e>.7?n:t,{both:!0,crisp:!0});let a=tg(r.geometry(),9,{bound:[0,2.5,0,9],shadow:!1}),o=tg(i.geometry(),18,{bound:[0,2.5,0,9],shadow:!1}),s=Array.from({length:9},(e,t)=>{let n=Math.ceil(t/2),r=t%2?1:-1;return[4.6-n*2.05+K(t)*.4,2.7+K(t*3)*1.1-n*.2,r*n*1.15]});return J(q(a,o),e=>{s.forEach(([t,n,r],i)=>{let s=n+Math.sin(e*.9+i)*.35,c=Math.sin(e*7+i*1.1)*.65+.12,l=t+Math.sin(e*.4+i)*.3;eg(a,i,l,s+c*-.08,r,0,0,.05,1.15),eg(o,i*2,l,s+.08,r+.1,-c,0,0,1.15),rv.position.set(l,s+.08,r-.1),rv.rotation.set(c,0,0),rv.scale.set(1.15,1.15,-1.15),rv.updateMatrix(),o.setMatrixAt(i*2+1,rv.matrix)}),a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0},e.rng()*9)},duckbig(e){let t=e.c,n=new G,r=new G,i=dm(t,-.1,0,-.02),a=`#ff8a1f`,o=U(t,.08);n.surf(24,12,(e,t)=>{let n=e*B,r=Math.sin(t*Math.PI),i=-Math.cos(t*Math.PI),a=Math.sin(n)*r,o=Math.cos(n)*r,s=Math.max(0,-a-.45);return[a*6.3-s*1.2,4+i*3.7+s*s*9*Math.max(.2,i+.75),o*5.1*(1-s*.55)]},(e,t)=>V(i,o,t),{closed:!0,smooth:!0});for(let e of[-1,1])n.surf(14,6,(t,n)=>{let r=t*B,i=Math.sin(n*Math.PI/2);return[-.9+Math.cos(r)*3*i-i*Math.max(0,-Math.cos(r))*.9,4.6+Math.sin(r)*1.7*i+Math.max(0,-Math.cos(r))*i*.9,e*(4.55+.85*Math.cos(n*Math.PI/2)-i*.15*3)]},(e,n)=>V(o,dm(t,-.05),n),{closed:!0,smooth:!0,flip:e>0});r.sphere(3.35,t,{seg:20,smooth:!0,top:o}).loft([{at:[2.4,-.55,0],r:[.75,1.7]},{at:[3.9,-.4,0],r:[.42,1.45]},{at:[5,-.1,0],r:[.18,.85]},{at:[5.2,-.05,0],r:.03}],14,e=>e>.28&&e<.72?H(a,.07):a,{smooth:!0,sub:2}).loft([{at:[2.4,-1.2,0],r:[.5,1.2]},{at:[3.9,-1.15,0],r:[.24,.9]},{at:[4.4,-1.05,0],r:.03}],12,H(a,.08),{smooth:!0});for(let e of[-1,1])r.sphere(.62,`#241a2e`,{at:[2.2,.85,e*2.2],s:[.75,1.2,.75],seg:10,smooth:!0}).sphere(.2,`#ffffff`,{at:[2.62,1.2,e*2.38],seg:6,glow:1}).sphere(.55,`#ff9a5a`,{at:[2.1,-.35,e*2.65],s:[.6,.55,.45],seg:8,smooth:!0});r.loft([{at:[-.2,3.1,0],r:.4},{at:[-.5,3.9,0],r:.26},{at:[-1.2,4.3,0],r:.04}],6,t,{smooth:!0}),e.theme!==`ocean`&&n.surf(26,2,(e,t)=>{let n=e*B,r=[1.22,1,0][Math.round(t*2)]*(1+.03*Math.sin(n*5));return[Math.sin(n)*6*r,[.02,.2,.18][Math.round(t*2)],Math.cos(n)*5*r]},(e,t)=>t<.5?`#d5f4ff`:`#5cc3ee`,{closed:!0,crisp:!0});let s=rg(r.build({ao:0}),2.7,10.3,0),c=q(n.build(),s);return J(q(c),e=>{c.rotation.z=Math.sin(e*.9)*.035,c.rotation.x=Math.sin(e*.7)*.03,s.rotation.y=Math.sin(e*.5)*.18,s.rotation.z=Math.sin(e*1.4)*.04},e.rng()*9)},bear(e){let t=e.c,n=U(t,.09),r=V(U(t,.26),`#fff0d8`,.5),i=new G,a=new G;i.sphere(1,t,{at:[0,3.9,0],s:[3.3,3.7,2.9],seg:18,smooth:!0,top:n}).sphere(1,r,{at:[0,3.7,1.25],s:[2.2,2.6,1.9],seg:14,smooth:!0}).sphere(1,t,{at:[0,9.2,.1],s:[3,2.65,2.55],seg:18,smooth:!0,top:n}).sphere(1,r,{at:[0,8.45,2],s:[1.4,1.05,1.1],seg:12,smooth:!0}),i.sphere(.42,`#3a2424`,{at:[0,8.95,2.98],s:[1.25,.85,.7],seg:8,smooth:!0}).tube([[-.6,8.05,2.95],[-.25,7.88,3.05],[0,8.2,3.08],[.25,7.88,3.05],[.6,8.05,2.95]],.07,`#3a2424`,{seg:8,radial:4});for(let e of[-1,1]){i.sphere(1.15,t,{at:[e*2.3,11.35,0],s:[1,1,.6],seg:10,smooth:!0,top:n}).sphere(.7,`#ffb0a8`,{at:[e*2.3,11.35,.42],s:[1,1,.5],seg:8,smooth:!0}).sphere(.33,`#2a1a20`,{at:[e*1.15,9.65,2.28],s:[.9,1.15,.6],seg:8,smooth:!0}).sphere(.1,`#ffffff`,{at:[e*1.15-.08,9.82,2.47],seg:5,glow:1}).sphere(.5,`#ff9a90`,{at:[e*1.95,8.6,1.85],s:[1,.65,.4],seg:8,smooth:!0}),i.loft([{at:[e*1.7,2.1,.6],r:1.35},{at:[e*2.7,1.6,2.6],r:1.25},{at:[e*3,1.5,3.5],r:1.35},{at:[e*3.05,1.5,4.1],r:.9},{at:[e*3.05,1.5,4.2],r:.03}],12,t,{smooth:!0}).sphere(.75,r,{at:[e*3.08,1.45,3.75],s:[1,1,.7],seg:9,smooth:!0});for(let t of[-.6,0,.6])i.sphere(.25,r,{at:[e*3.08+t,2.5-Math.abs(t)*.3,3.98],s:[1,1,.5],seg:6,smooth:!0})}i.loft([{at:[2.3,6,.6],r:.95},{at:[3.6,4.6,1.5],r:.92},{at:[3.2,3.3,2.6],r:.98},{at:[2.9,2.9,2.9],r:.03}],10,t,{smooth:!0});for(let e of[-1,1])i.loft([{at:[0,6.75,2.5],r:.18},{at:[e*.8,6.85,2.62],r:[.62,.3]},{at:[e*1.5,6.8,2.4],r:[.78,.28]},{at:[e*1.6,6.8,2.38],r:.03}],6,`#e8333f`);i.sphere(.38,`#ff5a5f`,{at:[0,6.75,2.75],seg:7,smooth:!0}),i.spin([[.7,0],[1.05,.4],[1.1,1.1],[.8,1.6],[.95,1.7],[.95,1.95],[.7,1.95]],12,(e,t)=>t>.6?`#ffc23a`:`#c8643a`,{at:[2.6,1.6,4.3],s:.8,crisp:!0}),a.loft([{at:[.3,-.4,0],r:.95},{at:[-.9,.9,.3],r:.88},{at:[-1.7,2.6,.5],r:.92},{at:[-1.85,3.3,.55],r:.7},{at:[-1.88,3.45,.55],r:.03}],11,t,{smooth:!0}).sphere(.52,r,{at:[-1.75,2.6,1.15],s:[1,1,.55],seg:8,smooth:!0});let o=rg(a.build({ao:0}),-2.4,6,.4);return J(q(i.build(),o),e=>{o.rotation.z=Math.sin(e*3.2)*.22+.02,o.rotation.x=Math.sin(e*1.6)*.06},e.rng()*9)},snowman(e){let t=new G,n=`#ffffff`,r=`#cddff2`,i=`#2b3350`;t.blob(2.1,r,{at:[0,.05,0],s:[1.05,.13,1.05],top:n}),t.blob(1.55,r,{at:[0,1.4,0],top:n,smooth:!0,detail:3,rough:.02,jitter:0,s:[1,.95,1]}).blob(1.1,r,{at:[0,3.35,0],top:n,smooth:!0,detail:3,rough:.02,jitter:0}).blob(.82,r,{at:[0,4.7,0],top:n,smooth:!0,detail:3,rough:.02,jitter:0}),t.cyl(1.05,1.05,.12,i,{at:[.05,5.33,0],rot:[0,0,-8],seg:14}).cyl(.68,.62,.95,i,{at:[.12,5.8,0],rot:[0,0,-8],seg:14,top:`#4a5580`}).cyl(.67,.65,.2,`#e8333f`,{at:[.08,5.48,0],rot:[0,0,-8],seg:14}),t.cone(.15,.95,`#ff8a2a`,{at:[0,4.68,1.2],rot:[90,0,0],seg:7});for(let e of[-1,1])t.ball(.12,_0,{at:[e*.28,4.92,.72]}).sphere(.15,`#ffb0b8`,{at:[e*.48,4.62,.62],s:[1,.7,.5],seg:6});for(let e=-2;e<=2;e++)t.ball(.055,_0,{at:[e*.13,4.38+e*e*.022,.75-e*e*.012],detail:0});for(let[e,n]of[[3.75,1.02],[3.3,1.1],[2.85,1]])t.ball(.12,_0,{at:[0,e,n]});t.torus(.78,.2,`#e8333f`,{at:[0,4.12,0],rot:[90,0,0],seg:16,tubeSeg:6}).rbox(.36,1.2,.14,`#ff5a5f`,{at:[.42,3.55,.98],rot:[-8,0,8],r:.05});for(let e=0;e<3;e++)t.box(.38,.1,.16,n,{at:[.4+e*.03,3.85-e*.32,1],rot:[-8,0,8]});for(let e of[-1,1])t.beam([e*.95,3.5,0],[e*1.95,4.2,.1],.07,`#6b4a30`,{w2:.045}).beam([e*1.7,4.02,.08],[e*1.8,4.5,.1],.04,`#6b4a30`).beam([e*1.7,4.02,.08],[e*2.05,3.95,.1],.04,`#6b4a30`);return t}},rv=new _n,iv=`#ffc83a`,av=`#fffaf2`,ov=`#9a6236`,sv={balloon(e){let t=new G,n=e.c,r=`#fff6e4`,i=dm(n,.12,.05,.06),a=new G;t.spin([[.95,5.6],[1.5,6.2],[3.4,8.2],[5.6,10.6],[6.8,13],[6.75,15.4],[5.5,17.8],[3,19.4],[0,19.95]],24,(e,t)=>{let a=Math.floor(e*24/2);return t>.44&&t<.58?Math.floor(e*24)%2?iv:r:a%3==0?n:a%3==1?r:i},{smooth:!0,crisp:!0}),t.spin([[1.02,5.4],[1.1,5.75]],12,H(n),{both:!0});for(let e=0;e<12;e++){let r=e/12*B;t.extrude(l_(.5),.05,e%2?n:H(n,.1),{at:[Math.sin(r)*6.86,14,Math.cos(r)*6.86],rot:[0,r*180/Math.PI,0]})}t.spin([[.95,0],[1.2,.2],[1.3,1.6],[1.4,1.65],[1.4,1.9],[1.2,1.9],[1.1,.4]],10,(e,t)=>t>.4&&t<.75?`#7a4a26`:(Math.floor(e*10)+Math.floor(t*6))%2?`#c98e4e`:`#b57a3c`,{crisp:!0}),t.ring(8,(e,n,r,i)=>{t.beam([r(1.3),1.8,i(1.3)],[r(1.05),5.5,i(1.05)],.035,`#5a4636`,{seg:3}),n%2&&t.blob(.26,`#c9a878`,{at:[r(1.5),1.1,i(1.5)],s:[1,1.3,1],top:`#e8cfa0`,seed:n,detail:0})}),t.put(o_(`#ff5f8f`,`#4a3020`,i_[0],1),{at:[-.45,1.5,.3]}).put(o_(`#3f9fef`,`#2a1f1a`,i_[1],1),{at:[.45,1.5,.35]}).cyl(.28,.35,.5,`#8a92a8`,{at:[0,4.1,0],seg:8}).beam([-.9,4,0],[.9,4,0],.05,`#8a92a8`),a.spin([[0,0],[.32,.35],[.2,1],[0,1.8]],7,(e,t)=>V(`#fff2a0`,`#ff7a1f`,t),{glow:2.6,blend:!0});let o=rg(a.build(),0,4.35,0),s=q(t.build({ao:0}),o);return J(q(s),e=>{let t=Math.sin(e*.8)>.2?1:.35;o.scale.set(1,t*(1+Math.sin(e*25)*.12),1),s.position.y=Math.sin(e*.45)*.8,s.rotation.z=Math.sin(e*.6)*.03,s.rotation.y=Math.sin(e*.2)*.4},e.rng()*20)},airship(e){let t=new G,n=e.c,r=[new G,new G];t.spin([[0,-19.8],[1.8,-18.8],[4,-15],[5.5,-9],[6,-2],[5.9,5],[5,11.5],[3.4,16],[1.6,18.9],[0,19.6]],24,(e,t)=>{let r=Math.floor(e*24),i=Math.floor(t*9);return i===0||i===8?iv:(r+1)%8<2||i===4&&(r<9||r>14)?`#fff8ea`:r%8==4||r%8==5?H(n,.04):n},{smooth:!0,crisp:!0,rot:[0,0,-90],at:[0,9.6,0]});for(let e of[1,-1])t.text(`絶叫号`,3.1,H(n,.16),{at:[.4,10,e*6.02],rot:[0,e>0?0:180,0],res:26});for(let[e,r]of[[0,1],[90,1],[180,1],[270,1]]){let i=new G;i.extrude([[-17.8,2.2],[-12,4],[-14.4,8],[-19,8.2]],.35,H(n,.03),{bevel:.08}).extrude([[-18.4,6.2],[-13.6,6.4],[-14.4,8.02],[-19.02,8.22]],.44,iv),t.put(i,{at:[0,9.6,0],rot:[e+45,0,0],s:[1,r*.86,1]})}t.rbox(11.4,2.4,3.2,`#a8683a`,{at:[1.5,2,0],r:.6,top:`#d1935a`}).rbox(11.8,.4,3.5,iv,{at:[1.5,3.1,0],r:.12});for(let e of[1,-1])for(let n=0;n<7;n++)t.quad(.95,.95,`#ffe6a0`,{at:[-2.7+n*1.4,2.25,e*1.62],rot:[0,e>0?0:180,0],glow:1.5});t.quad(2.2,1,`#bfe8ff`,{at:[7.24,2.35,0],rot:[0,90,0]});for(let e of[-3,1.5,6])for(let n of[-1.2,1.2])t.beam([e,3.1,n],[e,4.6,n*1.3],.13,`#6a4a34`);for(let e of[-1,1])t.beam([-1,2.6,e*1.5],[-1,3,e*4],.18,`#8a92a8`).loft([{at:[-2.4,3,e*4.2],r:.15},{at:[-1.8,3,e*4.2],r:.6},{at:[0,3,e*4.2],r:.55},{at:[.4,3,e*4.2],r:.1}],8,`#5a6488`);r.forEach(e=>{e.ball(.28,iv,{});for(let t=0;t<3;t++)e.put(new G().loft([{at:[0,.1,0],r:[.06,.12]},{at:[0,1,0],r:[.05,.3]},{at:[0,1.8,0],r:.03}],5,av),{rot:[t*120,0,0]})});for(let e=0;e<9;e++){let n=-9+e*2.6;t.extrude([[-.5,0],[.5,0],[0,-1]],.05,mm[e%7],{at:[n,4.2-Math.abs(Math.sin(e*1.4))*.4+Math.abs(n)*.05,3.4]})}let i=r.map((e,t)=>rg(e.build({ao:0}),-2.6,3,t?-4.2:4.2)),a=new G().bulb(.3,`#ff4a4a`,[-18.6,9.6,0],3).bulb(.3,`#ff4a4a`,[19.8,9.6,0],3).bulb(.25,`#4dff9a`,[1.5,.7,0],3).build(),o=q(t.build({ao:0}),...i,a);return J(q(o),e=>{for(let t of i)t.rotation.x=e*14;a.visible=e%1.2<.7,o.position.y=Math.sin(e*.4)*.7,o.rotation.z=Math.sin(e*.3)*.02,o.rotation.x=Math.sin(e*.5)*.015},e.rng()*20)},plane(e){let t=new G,n=`#2f7fe8`,r=`#ffffff`,i=new G;t.loft([{at:[12,2.75,0],r:.05},{at:[11.6,2.8,0],r:[.6,.6]},{at:[10.4,2.9,0],r:[1.2,1.15]},{at:[8.2,2.9,0],r:[1.5,1.5]},{at:[-5,2.9,0],r:[1.5,1.5]},{at:[-9.2,3.45,0],r:[.85,.85]},{at:[-11.8,3.9,0],r:.12}],18,e=>{let t=Math.cos(e*B);return t<-.35?`#dfe6f2`:t<-.1?n:r},{smooth:!0,crisp:!0,sub:2});for(let i of[-1,1]){for(let n=0;n<17;n++)t.quad(.38,.48,e.night?`#ffe6a0`:`#3a5a86`,{at:[-4.6+n*.76,3.32,i*1.475],rot:[i>0?-16:16,i>0?0:180,0],glow:e.night?1.6:void 0});t.quad(1,.55,`#2f4468`,{at:[10.35,3.62,i*.72],rot:[-30,i>0?38:142,0]});let a=(e,a,o,s,c,l,u,d)=>t.surf(6,5,(t,n)=>{let r=t*B,f=W(o,s,n);return[e-c*n+Math.cos(r)*f*.5,l+u*n+Math.sin(r)*d*(1-n*.6)*(1+Math.cos(r)*.4),i*(.9+a*n)]},(e,t)=>t>.8?n:t>.6?r:`#e6ecf6`,{closed:!0,crisp:!0,flip:i>0});a(2.2,12,4.6,1.3,5.4,2.05,1.4,.32),t.extrude([[-.6,0],[.6,0],[-.2,1.3],[-.9,1.3]],.16,n,{at:[-3.4,3.45,i*12.9]}),a(-9.4,4,2.3,.9,1.8,3.75,.4,.16),t.spin([[.62,0],[.82,.3],[.85,1.6],[.6,2.9],[.36,3]],12,(e,t)=>t<.2?iv:t<.6?r:`#8a96ac`,{at:[2.9,1.15,i*4.6],rot:[0,0,90],crisp:!0}).disc(.6,`#3a4256`,{at:[2.88,1.15,i*4.6],rot:[0,90,0],seg:12}).box(1.4,.7,.2,`#dfe6f2`,{at:[1.3,1.95,i*4.6]})}t.extrude([[-8.2,0],[-11.6,.2],[-13,4.6],[-11,4.6]],.3,n,{at:[0,3.9,0],bevel:.05}).extrude(l_(.62),.42,iv,{at:[-11.2,6.5,0]}).extrude([[-.7,0],[.8,0],[.2,.6],[-.7,.7]],.3,n,{at:[-7.4,4.05,0]}),i.bulb(.22,`#ff3b30`,[-3.6,3.5,13.1],3).bulb(.22,`#3bff6a`,[-3.6,3.5,-13.1],3).bulb(.2,`#ffffff`,[-12.2,4,0],3);let a=i.build(),o=q(t.build({ao:0}),a);return J(q(o),e=>{a.visible=e%1<.35,o.position.y=Math.sin(e*.5)*.6,o.rotation.x=Math.sin(e*.35)*.08,o.rotation.z=.03+Math.sin(e*.5)*.02},e.rng()*20)},ship(e){let t=new G,n=`#7a4522`,r=`#c98e52`,i=`#c8262c`,a=`#fff3dc`,o=e.theme===`horror`,s=e=>5.4+(e>0?2.1*e*e:3.6*e*e),c=(e,t,n,r=1)=>{let i=e*2-1,a=3.4*Math.max(0,1-Math.abs(i)**(i>0?2.2:5))**.62,o=W(.15,s(i),t),c=t**.42;return[i*12.2*(.8+.2*t)+(i>.9?t*.8:0),o,n*a*c*r+(i<-.9?n*1.4*t:0)]};for(let e of[1,-1])t.surf(18,7,(t,n)=>c(t,n,e),(e,t)=>{let r=Math.floor(t*7);return r===6?iv:r===4?i:r<2?H(n,.06):(Math.floor(e*18)+r)%2?n:U(n,.03)},{flip:e<0,crisp:!0});t.surf(18,1,(e,t)=>{let n=e*2-1,r=c(e,.86,1),i=Math.max(.05,r[2]);return[r[0],s(n)*.88-(n<-.45?-0:0),W(i,-i,t)]},e=>Math.floor(e*18)%2?r:U(r,.05),{crisp:!0}),t.box(5.6,3.4,5,n,{at:[-9.6,9.2,0],top:U(n,.06)}).box(6.2,.4,5.6,iv,{at:[-9.6,10.9,0]}).box(5.8,.35,5.3,i,{at:[-9.6,7.7,0]});for(let e of[1,-1])for(let n=0;n<3;n++)t.quad(.95,1.4,o?`#9affb0`:`#ffe09a`,{at:[-11.4+n*1.7,9.3,e*2.53],rot:[0,e>0?0:180,0],glow:1.6});for(let e=0;e<3;e++)t.quad(.95,1.5,o?`#9affb0`:`#ffe09a`,{at:[-12.44,9.3,-1.5+e*1.5],rot:[0,-90,0],glow:1.6});for(let e=0;e<6;e++)for(let n of[2.7,-2.7])t.beam([-12.4+e*1.1,11,n],[-12.4+e*1.1,12,n],.08,iv,{seg:4});for(let e of[2.7,-2.7])t.box(5.9,.14,.16,n,{at:[-9.6,12,e]}).beam([-12.4,12,e],[-12.6,13.4,e],.07,iv).bulb(.38,o?`#7dffb0`:`#ffd070`,[-12.6,13.7,e],2.6);for(let e of[1,-1])for(let n=0;n<6;n++){let r=c(.27+n*.1,.52,e);t.rbox(.95,.95,.25,i,{at:[r[0],r[1]+.1,+r[2]],r:.06}).cyl(.26,.32,1.2,`#2f3040`,{at:[r[0],r[1]+.1,r[2]+e*.5],rot:[90,0,0],seg:8})}t.beam([10.8,7.4,0],[15.4,10.2,0],.26,ov,{w2:.12,seg:6}).loft([{at:[11.2,5.6,0],r:.6},{at:[12.9,6.6,0],r:.42},{at:[13.1,7.8,0],r:.34},{at:[13.8,8.2,0],r:[.4,.34]},{at:[14.6,7.9,0],r:.05}],7,iv);let l=(e,n,r,o)=>{t.beam([e,4,0],[e,n,0],.3,ov,{w2:.16,seg:7}).spin([[.6,0],[.95,.9],[.8,.9]],8,ov,{at:[e,n-3.4,0]});for(let s=0;s<2;s++){let c=W(o,n-4,s/2)+.2,l=W(o,n-4,(s+1)/2)-.25,u=r*(1-s*.22),d=u*.86;t.beam([e+.35,l,-d/2-.4],[e+.35,l,d/2+.4],.15,ov,{seg:5}),t.surf(6,5,(t,n)=>{let r=W(u,d,n),i=Math.sin(n*Math.PI)*1.35*(1-.45*(t*2-1)**2);return[e+.4+i,W(c,l,n),(t-.5)*r]},(e,t)=>Math.floor(t*5)%2?a:s?i:`#f3dfba`,{both:!0,crisp:!0})}};l(4.4,25,7.6,9),l(-3,27,8.4,9.4),l(-9.8,20.5,5.6,13);for(let[e,n]of[[4.4,23],[-3,25],[-9.8,18.6]])for(let r of[1,-1])for(let i of[-1.3,1.3])t.beam([e,n-1.8,0],[e+i,6,r*3.4*.95],.05,`#4a3a30`,{seg:3});t.beam([15.2,10,0],[4.4,22,0],.05,`#4a3a30`,{seg:3}).surf(1,4,(e,t)=>{let n=[W(14.6,5.4,t),W(9.9,19,t),0],r=[W(12,5.4,t),W(8.6,9.6,t),1.3*Math.sin(t*3)];return[W(n[0],r[0],e),W(n[1],r[1],e),W(n[2],r[2],e)]},a,{both:!0}),e.theme!==`ocean`&&t.surf(30,2,(e,t)=>{let n=e*B,r=[1.14,1,.55][Math.round(t*2)]*(1+.035*Math.sin(n*7));return[Math.sin(n)*13.4*r*.92,[.02,.35,.3][Math.round(t*2)],Math.cos(n)*4.3*r]},(e,t)=>t<.5?`#e4f8ff`:`#4fb4e4`,{closed:!0,crisp:!0});let u=lh(3.4,2.1,`#24222e`,{}),d=new G().sphere(.5,`#ffffff`,{at:[0,.12,0],s:[1,.9,.22],seg:8}).box(.5,.36,.2,`#ffffff`,{at:[0,-.36,0]}).sphere(.13,`#24222e`,{at:[-.19,.1,.09],seg:5}).sphere(.13,`#24222e`,{at:[.19,.1,.09],seg:5}).beam([-.85,-.75,-.02],[.85,.35,-.02],.08,`#ffffff`).beam([.85,-.75,-.02],[-.85,.35,-.02],.08,`#ffffff`),f=new G().put(d).put(d,{rot:[0,180,0]}).build();rg(u,-3,27.9,0),rg(f,-1.35,26.9,0),u.scale.x=-1,rg(u,-3.05,28,0),f.position.x=-4.7;let p=rg(lh(2.2,1.2,i,{taper:1}),4.4,25.9,0);p.scale.x=-1,t.beam([-3,27,0],[-3,28.1,0],.08,ov).beam([4.4,25,0],[4.4,26,0],.07,ov);let m=q(t.build(),u,f,p);return J(q(m),e=>{m.rotation.z=Math.sin(e*.7)*.03,m.rotation.x=Math.sin(e*.55)*.035,m.position.y=Math.sin(e*.9)*.15,f.position.z=Math.sin(2.4-e*5)*.14},e.rng()*20)},shuttle(e){let t=new G,n=new G,r=`#fbfcff`,i=`#ff7a3a`,a=`#8a93a8`,o=`#3a4258`,s=new G,c=new G;t.taper(16,16,13.4,13.4,1.8,`#8f8a92`,{at:[0,.9,0],top:`#b9b4ba`}).box(13,.12,13,`#6a6670`,{at:[0,1.85,0]}).spin([[3.6,1.92],[2.6,1.95],[2.5,1.3]],16,`#4a4652`,{crisp:!0});for(let e of[0,90,180,270]){let n=e*Math.PI/180;t.quad(1.4,1.4,`#ffcf3a`,{at:[Math.sin(n)*5.6,1.93,Math.cos(n)*5.6],rot:[-90,0,e]})}let l=-5.4,u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[e,n]of u)t.beam([l+e*1.4,1.8,n*1.4],[l+e*1.4,41,n*1.4],.2,`#e8453a`);for(let e=0;e<13;e++){let n=1.8+e*3;for(let r=0;r<4;r++){let i=u[r],a=u[(r+1)%4];t.beam([l+i[0]*1.4,n+3,i[1]*1.4],[l+a[0]*1.4,n+3,a[1]*1.4],.12,`#e8453a`);let o=e%2?[i,a]:[a,i];t.beam([l+o[0][0]*1.4,n,o[0][1]*1.4],[l+o[1][0]*1.4,n+3,o[1][1]*1.4],.09,`#f07a6a`)}}t.box(3.4,.3,3.4,o,{at:[l,41,0]}).beam([l,41,0],[l,45.4,0],.12,`#e8453a`,{w2:.04});for(let e of[13,23,33])t.rbox(4.2,.9,1,iv,{at:[-2.4000000000000004,e,0],r:.1}).box(3.2,.2,3.2,o,{at:[l,e-.6,0]});for(let[e,n]of[[6,5.4],[6,-5.4]])t.beam([e,1.8,n],[e,9,n],.13,a).rbox(1.5,.8,.5,o,{at:[e,9.2,n],r:.08}).quad(1.2,.55,`#fff6d8`,{at:[e,9.2,n+(n>0?-.27:.27)],rot:[0,n>0?180:0,0],glow:2.2});t.cyl(1.4,1.4,3.4,r,{at:[5.6,3.6,-1],seg:12,top:`#d5e0f2`}).dome(1.4,r,{at:[5.6,5.3,-1],seg:12}).tube([[5,4.8,-.6],[4,5.4,0],[2,4.4,0]],.14,a,{seg:6,radial:5}),n.spin([[2.05,2.8],[2.1,12],[2.1,24],[1.98,29],[1.6,33.4],[.95,37],[0,39.6]],20,(e,t)=>{let n=Math.floor(t*6),a=Math.floor(e*20);return n===5?i:n===4?a%20<20?i:r:n===0?Math.floor(a/5)%2?r:o:r},{smooth:!0,crisp:!0}).spin([[2.14,12],[2.2,12.2],[2.2,13],[2.14,13.2]],20,i,{crisp:!0}).spin([[2.14,24],[2.2,24.2],[2.2,24.8],[2.14,25]],20,o,{crisp:!0}).spin([[1.1,2.8],[1.75,.6],[1.6,.6],[.9,2.6]],14,o,{crisp:!0});for(let e=0;e<4;e++)n.put(new G().extrude([[1.9,3],[4.3,.4],[4.5,3.2],[2.05,9.6]],.42,i,{bevel:.08}),{rot:[0,e*90+45,0]});for(let[e,t]of[[28.3,.95],[20,.65]])n.torus(t,.2,iv,{at:[0,e,2.02-(e>25?.05:0)],seg:16,tubeSeg:5}).disc(t,`#bfeaff`,{at:[0,e,2.1],seg:16,glow:1.5});n.text(`夢`,1.6,`#e8453a`,{at:[0,16.4,2.16]}).extrude(l_(.75),.1,`#2f7fe8`,{at:[0,9,2.14]}),c.spin([[1.5,0],[1.9,-2],[1.2,-6],[0,-11]],10,(e,t)=>V(`#fff6c8`,`#ff6a1f`,t),{glow:3,blend:!0});for(let e of[45.5,41.3])s.bulb(.34,`#ff3b30`,[l,e,0],3);for(let[e,t]of u)s.bulb(.24,`#ff3b30`,[e*6.6,2.1,t*6.6],3);let d=rg(n.build({ao:0}),0,1.9,0),f=c.build(),p=s.build(),m=ng(8,{at:[0,1.6,0],rise:2.6,size:1.5,spread:4.6,life:4.5}),h=ng(14,{at:[0,1.4,0],rise:5,size:5,spread:11,life:2.4,seed:9}),g=q(t.build(),q(d),p,m.mesh,h.mesh);f.position.y=1,d.add(f),f.visible=!1,h.mesh.visible=!1;let _=-1,v=new L,y=new L,b=J(g,(e,t)=>{p.visible=e%1.3<.65,m.update(e),_<0&&t.riding&&(g.getWorldPosition(v),y.copy(t.head).sub(v).setY(0).length()<110&&(_=t.time,t.fx.sound(`rumble`,{gain:1,at:v}),t.fx.sound(`fire`,{gain:1,at:v,delay:1.2})));let n=_<0?0:t.time-_,r=Math.max(0,n-1.6);f.visible=n>.7,h.mesh.visible=n>.7&&n<11,h.mesh.visible&&h.update(e),f.visible&&f.scale.set(1,(.8+.2*Math.sin(e*40))*Math.min(1.6,.4+n*.4),1),d.position.y=1.9+2.6*r*r,d.position.x=n>.7&&!r?Math.sin(e*60)*.05:0,d.visible=d.position.y<900},e.rng()*9);return b.reset=()=>{_=-1},b},bullet(e){let t=new G,n=new G,r=new G,i=`#ffffff`,a=`#1f5fd0`;t.box(50,.9,5,`#a9a6b0`,{at:[0,3.55,0],top:`#cfccd4`}).box(50,.9,.25,`#c9c6d0`,{at:[0,4.3,2.4]}).box(50,.9,.25,`#c9c6d0`,{at:[0,4.3,-2.4]});for(let e=0;e<5;e++){let n=-20+e*10;t.taper(2.4,3.4,1.7,2.4,3.1,`#9a97a4`,{at:[n,1.55,0],top:`#bdbac4`}).box(2.4,.5,4.2,`#bdbac4`,{at:[n,3.1,0]}),t.beam([n,4,-2.3],[n,8.6,-2.3],.12,`#6a7488`).beam([n,8.3,-2.3],[n,8.3,.3],.08,`#6a7488`)}for(let e of[-.72,.72])t.box(50,.14,.12,`#5a5f70`,{at:[0,4.08,e]});t.box(50,.04,.04,`#3a4050`,{at:[0,8.25,0]});let o=(t,n,r)=>{let o=[[1.25,0],[1.55,.35],[1.62,1.4],[1.5,2.3],[1.05,2.95],[0,3.1],[-1.05,2.95],[-1.5,2.3],[-1.62,1.4],[-1.55,.35],[-1.25,0],[0,-.05]];t.surf(12,1,(e,t)=>{let[i,a]=o[Math.round(e*12)%12];return[W(n,r,t),a,i]},e=>{let t=Math.floor(e*12);return t===0||t===9?`#c6ccda`:i},{closed:!0,crisp:!0,flip:!0});for(let i of[1,-1]){t.quad(r-n,.34,a,{at:[(n+r)/2,.98,i*1.615],rot:[i>0?3:-3,i>0?0:180,0]}).quad(r-n,.1,a,{at:[(n+r)/2,.68,i*1.6],rot:[i>0?3:-3,i>0?0:180,0]});let o=Math.floor((r-n-1)/1.15);for(let r=0;r<o;r++)t.quad(.72,.62,e.night?`#ffe9b0`:`#3a4a68`,{at:[n+1+r*1.15,1.72,i*1.6],rot:[i>0?-7:7,i>0?0:180,0],glow:e.night?1.7:void 0,top:e.night?void 0:`#6f86ac`})}t.box(r-n-1.6,.5,2.2,`#4a5064`,{at:[(n+r)/2,-.2,0]}).box(1.8,.35,1.4,`#d5d9e4`,{at:[(n+r)/2,3.15,0]})};o(n,-7.4,7.4),o(r,-7.4,1.5),r.loft([{at:[1.4,1.5,0],r:[1.58,1.62]},{at:[3.6,1.35,0],r:[1.4,1.55]},{at:[5.6,1,0],r:[.98,1.3]},{at:[7.4,.68,0],r:[.55,.85]},{at:[8.2,.52,0],r:[.25,.4]},{at:[8.35,.5,0],r:.02}],14,e=>{let t=Math.cos(e*B);return t<-.55?`#c6ccda`:t<-.15?a:i},{smooth:!0,crisp:!0,sub:2}).surf(4,2,(e,t)=>[3.1+t*-1.1,2.55+t*.42,(e-.5)*(1.9-t*.3)],`#22304a`,{both:!0});for(let e of[1,-1])r.sphere(.2,`#fff6d0`,{at:[6.7,.95,e*.78],s:[1.5,.7,.8],seg:6,glow:2.4});let s={value:0},c=e=>{let t=e.clone();return t.userData={},t.onBeforeCompile=e=>{e.uniforms.uOff=s,e.vertexShader=`varying float vCx; uniform float uOff; attribute float cx;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vCx = cx + uOff;`),e.fragmentShader=`varying float vCx;
`+e.fragmentShader.replace(`void main() {`,`void main() {
 if (abs(vCx) > ${25 .toFixed(1)}) discard;`)},t.customProgramCacheKey=()=>`bulletclip`,t},l={solid:c(gp.solid),smooth:c(gp.smooth),glow:c(gp.glow)},u=new G().put(r,{at:[16.4,4.6,0]}).put(n,{at:[1.1,4.6,0]}).put(r,{at:[-14.2,4.6,0],rot:[0,180,0]}).build({ao:0,materials:l});u.traverse(e=>{let t=e.geometry;if(t){let n=t.attributes.position,r=new Float32Array(n.count);for(let e=0;e<n.count;e++)r[e]=n.getX(e);t.setAttribute(`cx`,new ue(r,1)),e.frustumCulled=!1}});let d=e.rng()*3;return J(q(t.build(),u),e=>{let t=(e+d)%15,n=t<2.6?-62*(1-t/2.6)**2:t<10?0:62*Math.min(1,(t-10)/3)**2.2;s.value=n,u.position.x=n,u.visible=Math.abs(n)<54},3)},truck(e){let t=new G,n=e.c,r=`#2a2a34`;t.rbox(7.6,.4,2.2,`#4a5064`,{at:[0,.85,0],r:.08}).rbox(2.1,1.9,2.5,n,{at:[2.7,1.95,0],r:.28,top:U(n,.06)}).rbox(1.6,1,2.3,n,{at:[2.45,3.1,0],r:.25,top:U(n,.12)}).quad(1.9,.72,`#bfe8ff`,{at:[3.27,3.08,0],rot:[0,90,0],top:`#ffffff`});for(let e of[1,-1])t.quad(1,.62,`#9fd4f2`,{at:[2.45,3.1,e*1.16],rot:[0,e>0?0:180,0],top:`#e4f6ff`}).beam([3.2,2.4,e*1.25],[3.35,2.8,e*1.6],.05,r).box(.12,.4,.28,r,{at:[3.35,2.9,e*1.62]});t.rbox(.3,.45,2.55,`#d5dae6`,{at:[3.78,1.15,0],r:.06}).box(.1,.5,1.2,r,{at:[3.76,1.75,0]});for(let n of[1,-1])t.cyl(.22,.22,.12,`#fff2b8`,{at:[3.78,1.85,n*.9],rot:[0,0,90],seg:10,glow:e.night?2.4:1.3}).quad(1.5,.2,av,{at:[2.7,1.7,n*1.255],rot:[0,n>0?0:180,0]});t.box(5.1,.18,2.5,ov,{at:[-1.2,1.12,0]});for(let e of[1,-1])for(let n=0;n<2;n++)t.box(5.1,.34,.1,n?U(ov,.06):ov,{at:[-1.2,1.42+n*.4,e*1.22]});for(let e of[-3.7,1.3])for(let n=0;n<2;n++)t.box(.1,.34,2.5,ov,{at:[e,1.42+n*.4,0]});for(let[e,n,r,i,a,o]of[[-2.8,.4,1.3,1.4,1.3,0],[-1.3,.5,1.2,1.7,1.2,2],[.2,.45,1.4,1.2,1.3,4],[-2.2,-.7,1.4,1.9,.9,5],[-.4,-.65,1.5,1.5,1,3]])t.rbox(r,i,a,mm[o],{at:[e,1.2+i/2,n],r:.07,top:U(mm[o],.08)}).box(r+.02,i+.02,.2,av,{at:[e,1.2+i/2,n]}).box(.2,i+.02,a+.02,av,{at:[e,1.2+i/2,n]});t.blob(.5,`#a5683a`,{at:[.25,2.85,.45],top:`#c98e5a`,rough:.03,detail:2}).ball(.19,`#a5683a`,{at:[-.1,3.25,.45],detail:0}).ball(.19,`#a5683a`,{at:[.6,3.25,.45],detail:0}).ball(.2,`#f2d3a8`,{at:[.27,2.75,.9],s:[1.1,.8,.6]}).ball(.07,`#2a1a20`,{at:[.27,2.82,1.02],detail:0}).ball(.06,`#2a1a20`,{at:[.07,3,.88],detail:0}).ball(.06,`#2a1a20`,{at:[.46,3,.88],detail:0});for(let e of[2.6,-1.6,-2.9])for(let i of[1,-1])t.cyl(.62,.62,.42,r,{at:[e,.62,i*1.12],rot:[90,0,0],seg:14}).cyl(.32,.32,.46,`#e4e8f2`,{at:[e,.62,i*1.12],rot:[90,0,0],seg:8}).cyl(.12,.12,.5,n,{at:[e,.62,i*1.12],rot:[90,0,0],seg:6});return t},satellite(e){let t=new G,n=`#f2b53a`,r=`#c9d3e2`,i=new G;t.rbox(2,2.4,2,n,{at:[0,0,0],r:.2,top:`#ffe08a`}).cyl(.75,.85,.5,r,{at:[0,1.4,0],seg:12});for(let e=0;e<5;e++)t.box(2.04,.05,2.04,H(n,.1),{at:[0,-.9+e*.45,0]});for(let e of[-1,1]){t.beam([+e,0,0],[e*2,0,0],.1,r);for(let n=0;n<2;n++){let r=e*(3+n*2.05);t.rbox(1.95,2.5,.1,`#33406a`,{at:[r,0,0],r:.03});for(let e=0;e<3;e++)for(let n=0;n<4;n++)for(let i of[1,-1])t.quad(.55,.53,(e+n)%2?`#2f62e0`:`#4a86f8`,{at:[r-.6+e*.6,-.9+n*.6,i*.06],rot:[0,i>0?0:180,0],top:`#7fb4ff`})}}t.put(new G().spin([[.12,0],[.7,.2],[1.25,.65]],16,`#ffffff`,{both:!0,smooth:!0}).beam([0,0,0],[0,.95,0],.05,`#5a6488`).ball(.12,`#e8453a`,{at:[0,.98,0]}),{at:[0,-1.25,.6],rot:[140,0,0]}).beam([.5,1.6,0],[.7,2.5,0],.04,r).beam([-.4,1.6,0],[-.6,2.4,.2],.04,r),i.bulb(.16,`#ff3b30`,[.7,2.5,0],3).bulb(.14,`#4dff9a`,[-5.9,1.3,0],3).bulb(.14,`#4dff9a`,[5.9,1.3,0],3),t.disc(.5,`#8fe0ff`,{at:[0,.3,1.02],glow:1.4,seg:12});let a=i.build(),o=rg(q(t.build({ao:0}),a),0,2.5,0);return J(q(o),e=>{a.visible=e%1.1<.5,o.rotation.set(.2+Math.sin(e*.3)*.1,Math.sin(e*.17)*.6,.12)},e.rng()*20)}};function cv(e,t,n,r,i,a){return e===`mound`?n*(.85+.3*oi(r/14+a,i/14))*Math.cos(sn(t,0,1)*Math.PI/2)**1.5:e===`mesa`?n*s(1.02,.78,t*(.92+.16*oi(r/9,i/9))):e===`crater`?n*(Math.exp(-(((t-.85)/.17)**2))-.9*s(.85,.25,t)):-1.6*s(1.02,.72,t)}function lv(e,t,n=!1){let r=T[e],i=P[t],a=r.land??`mound`,o=r.size[0]/2,s=r.size[1],c=new G,l=e===`mountain`,u=l?40:34,d=l?13:12,f=a===`crater`?1.3:a===`lake`?1.12:1.02,p=i.ground,m=i.soil,h=V(m,`#8f8a92`,.45),g=t===`snow`,_=(e,t)=>{let n=e%u/u*B+(t%2?Math.PI/u:0),r=(1-t/d)*f,i=r*o*(1+(K(e%u*7+t*13)-.5)*.05),c=Math.sin(n)*i,l=Math.cos(n)*i;return[c,t===d?cv(a,0,s,0,0,3.7):cv(a,r,s,c,l,3.7),l]};return c.surf(u,d,(e,t)=>_(Math.round(e*u),Math.round(t*d)),(e,n)=>{let r=Math.floor(e*u),i=Math.floor(n*d),o=_(r,i),c=_(r,i+1),f=Math.abs(c[1]-o[1])/Math.max(.5,Math.hypot(c[0]-o[0],c[2]-o[2])),v=(o[1]+c[1])/2/s,y=K(r*3+i*17);return a===`mesa`?f>.9?V(m,U(m,.12),Math.floor(v*7)%2*.7+y*.25):V(p,U(p,.05),y):a===`crater`?f>.42?V(m,p,.3+y*.25):V(p,H(p,.05),y):a===`lake`?v<-.1?V(m,p,.3):V(p,U(p,.05),y):l&&v>.66+r%3*.05&&t!==`volcano`?V(`#ffffff`,`#dfeafb`,y*.8):l&&(f>.85||v>.42)?V(h,U(h,.1),y):V(g?`#dce9f6`:H(p,.06),U(p,.05),sn(v*1.1,0,1)*.7+y*.3)},{closed:!0,crisp:!0}),a===`lake`&&c.surf(30,2,(e,t)=>{let n=e*B,r=(1+.03*Math.sin(n*5))*o;return[Math.sin(n)*r*[.95,.88,0][Math.round(t*2)],-.3,Math.cos(n)*r*[.95,.88,0][Math.round(t*2)]]},(e,n)=>{let r=uv(t);return n<.5?U(r,.16):r},{closed:!0,smooth:!0}),n&&c.surf(u,5,(e,t)=>{let n=Math.round(e*u)%u,r=Math.round(t*5),i=n/u*B+(d%2,0),a=[0,.22,.5,.78,.98,f][r]*o*(r?1+(K(n*5+r)-.5)*.12*(r<5):1);return[Math.sin(i)*a,[-.62,-.5,-.33,-.17,-.06,0][r]*o*.9*(.9+K(n+r*3)*.2*(r&&r<5?1:0)),Math.cos(i)*a]},(e,t)=>V(H(m,.08),U(m,.06),t),{closed:!0,crisp:!0,jitter:.06}),c}var uv=e=>e===`volcano`?`#ff6a1f`:e===`candy`?`#7a4326`:e===`neon`||e===`cyber`?`#2456c8`:e===`horror`?`#4d7a4a`:e===`snow`?`#a9dcf5`:e===`space`?`#6a5cff`:`#43b4e8`,dv=(e,t,n,r,i)=>{let[a,o]=dg(t.theme);for(let s=0;s<n;s++){let n=t.rng()*B,c=r*(.35+.65*t.rng()),l=i*(.5+t.rng());e.blob(l,a,{at:[Math.sin(n)*c,l*.3,Math.cos(n)*c],s:[1.2,.8,1],top:o,seed:s+t.rng()*9,cap:t.snow?`#ffffff`:void 0,floor:-.6})}},fv=(e,t,n,r,i)=>{let a=t.theme===`candy`?`#ff8fc4`:t.theme===`wafu`?`#ffb7d0`:t.theme===`sunset`?`#e08a3a`:t.snow?`#5d9270`:t.night?`#2f6a5a`:`#4fa63d`;e.beam([n,-.4,r],[n+.3*i,2.6*i,r],.32*i,`#7a5230`,{w2:.2*i});for(let[o,s,c,l]of[[0,3.6,0,1.9],[1.2,4.5,.4,1.3],[-1,4.4,-.3,1.25],[.2,5.4,0,1.2]])e.blob(l*i,H(a,.1),{at:[n+o*i,s*i,r+c*i],top:t.snow?`#ffffff`:U(a,.12),seed:o+s})},pv=Object.fromEntries(Object.entries({mound(e){let t=new G;if(e.theme===`desert`||e.theme===`volcano`||e.theme===`space`?dv(t,e,6,5,1.1):(fv(t,e,0,0,1.25),dv(t,e,3,5,.6)),(e=>![`snow`,`desert`,`volcano`,`space`,`candy`,`neon`,`cyber`].includes(e))(e.theme))for(let e=0;e<9;e++)gg(t,[Math.sin(e*.7)*4.6,.3,Math.cos(e*.7)*4.6],.26,[`#ffffff`,`#ffd84a`,`#ff8fc4`][e%3],.6,{rot:[40,e*40,0]});return t},mountain(e){let t=new G;return dv(t,e,7,6,1.6),t.beam([0,-.5,0],[0,6.5,0],.13,`#e6e2dc`).extrude([[.1,0],[3,.8],[.1,1.7]],.08,`#e8332a`,{at:[0,4.7,0]}),t},mesa(e){let t=new G;if(dv(t,e,8,13,1.3),e.theme===`desert`)for(let[e,n,r]of[[-6,3,1],[7,-4,1.3],[2,8,.7]]){t.rbox(1.1*r,5*r,1.1*r,`#4f9a4a`,{at:[e,2.3*r,n],r:.3*r,top:`#7fc06a`});for(let i of[-1,1])t.rbox(1.5*r,.7*r,.7*r,`#4f9a4a`,{at:[e+i*1*r,(2.4+i*.5)*r,n],r:.2*r}).rbox(.7*r,1.8*r,.7*r,`#5aa653`,{at:[e+i*1.6*r,(3.1+i*.5)*r,n],r:.2*r,top:`#7fc06a`})}else e.theme!==`volcano`&&e.theme!==`space`&&(fv(t,e,-6,2,1.1),fv(t,e,7,-5,.9));return t},lake(e){let t=new G,n=new G,r=e.theme===`volcano`;for(let n=0;n<34&&!r;n++){let r=Math.floor(n/7)*1.31+K(n)*.3,i=25*(.9+K(n*3)*.05),a=2+K(n*5)*1.4,o=Math.sin(r)*i,s=Math.cos(r)*i;t.beam([o,-1,s],[o+(K(n*7)-.5)*.5,a,s],.06,e.snow?`#b9a878`:`#5f9a4a`,{seg:3,w2:.03}).beam([o+(K(n*7)-.5)*.5,a-.15,s],[o+(K(n*7)-.5)*.5,a+.55,s],.14,`#8a5a34`,{seg:5})}if(!r&&!e.snow)for(let e=0;e<12;e++){let n=2+K(e)*1.6,r=25*(.45+K(e*3)*.35),i=Math.sin(n)*r,a=Math.cos(n)*r,o=.7+K(e*5)*.7;t.surf(8,1,(t,n)=>{let r=.35+t*(B-.7)+e;return n?[i,.07,a]:[i+Math.sin(r)*o,.06,a+Math.cos(r)*o]},e%2?`#5fae4a`:`#4f9a45`),e%3==0&&t.spin([[0,0],[.5,.25],[.35,.6],[0,.35]],7,(e,t)=>V(`#ff8fc4`,`#fff0f6`,t),{at:[i,.1,a]})}if(r)return dv(t,e,7,18,1.4),t;n.loft([{at:[-2.3,.75,0],r:[.05,.4]},{at:[-1.9,.35,0],r:[.4,.75]},{at:[0,.25,0],r:[.5,.95]},{at:[1.7,.4,0],r:[.42,.62]},{at:[2.6,.85,0],r:.05}],10,e=>Math.cos(e*B)>.45?`#7a4a26`:Math.cos(e*B)>0?`#ffffff`:`#e8453a`,{crisp:!0,sub:2}).box(.4,.1,1.5,`#d9a766`,{at:[-.9,.72,0]}).box(.4,.1,1.5,`#d9a766`,{at:[.8,.72,0]});for(let e of[-1,1])n.beam([0,.85,e*.7],[-.7,0,e*2.4],.06,`#c98e56`).box(.6,.05,.3,`#c98e56`,{at:[-.75,0,e*2.5]});for(let e=0;e<4;e++){let t=e?.42:.8,r=-5-e*1.3-(e?.5:0),i=1.4+Math.sin(e*2)*.3,a=e?`#ffd84a`:`#ffffff`;n.sphere(.8*t,a,{at:[r,.35*t,i],s:[1.3,.75,.9],seg:9,smooth:!0}).sphere(.42*t,a,{at:[r+.75*t,1.15*t,i],seg:8,smooth:!0}).cone(.16*t,.4*t,`#ff9a2a`,{at:[r+1.3*t,1.1*t,i],rot:[0,0,-90],seg:5}).cone(.3*t,.6*t,a,{at:[r-+t,.7*t,i],rot:[0,0,50],seg:5})}let i=n.build({ao:0}),a=q(i);return i.position.set(0,0,9),J(q(t.build({ao:0}),a),e=>{a.rotation.y=e*.05,i.position.y=Math.sin(e*1.3)*.06,i.rotation.x=Math.sin(e*1.1)*.04},e.rng()*60)},crater(e){let t=new G,n=new G;dv(t,e,7,9,.9),t.blob(2.1,`#3a3442`,{at:[0,1,0],rot:[0,0,20],s:[1.25,1,1.1],top:`#6a6076`,rough:.24,detail:2,seed:4,floor:-.6});for(let[e,t,r,i,a,o]of[[.9,2.4,.5,15,-28,2.2],[-.8,2.5,.3,10,22,1.7],[.1,2.7,-.5,-18,4,2.6],[1.8,1.4,.8,30,-55,1.4]])n.cone(.4,o,`#6a5cff`,{at:[e,t,r],rot:[i,0,a],seg:5,glow:1.9,top:`#c9f5ff`});let r=ng(6,{at:[-.6,2.4,0],rise:6,size:1.1,spread:.8,life:5,color:`#8f8a9a`,top:`#cfcad6`}),i=n.build();return J(q(t.build({ao:0}),i,r.mesh),e=>{r.update(e),i.scale.setScalar(1+Math.sin(e*2)*.01)},e.rng()*9)}}).map(([e,t])=>[e,n=>{if(!P[n.theme]?.floating)return t(n);let r=t(n),i=r instanceof G?{object:r.build()}:r,a=T[e].land===`lake`?-.3:cv(T[e].land,0,T[e].size[1],0,0,3.7);return{...i,object:q(lv(e,n.theme,!0).build({ao:0}),rg(i.object,0,a,0))}}])),mv={...e_,...p_,...u1,...n0,...f0,...nv,...sv,...pv};Object.keys(mv);var hv=new Map;function gv(e,t,n){let r=t=>{hv.set(e,(hv.get(e)??0)|t)};return r(0),{c:t.color??T[e]?.tint??`#cccccc`,rng:gt((t.seed??0)*7919+ti(e)),lod:n,o:{color:t.color,seed:t.seed,get theme(){return r(1),t.theme}},get theme(){return r(1),t.theme},get night(){return r(2),!!P[t.theme]?.dark},get snow(){return r(4),t.theme===`snow`}}}function _v(e,t){let n=T[e]?.land?1:hv.get(e)??1;return n&1?t:`*${n&2&&P[t]?.dark?`n`:``}${n&4&&t===`snow`?`s`:``}`}function ey(e){let[t,n,r]=T[e]?.size??[3,3,3],i=T[e]?.tint??`#9aa4b8`;return new G().rbox(t,n,r,i,{at:[0,n/2,0]})}function ty(e,t){let n;try{n=(mv[e]??(()=>ey(e)))(gv(e,t,!1))}catch(t){console.warn(`[props]`,e,t),n=ey(e)}return n instanceof G?{object:n.build()}:n}function ny(e,t){let n=T[e];if(!n?.land||P[t.theme]?.floating)return ty(e,t);let r=ty(e,t),i=n.land===`lake`?-.3:n.land===`crater`?-.9*n.size[1]:n.size[1]*(n.land===`mesa`?1:.97);r.object.position.y=i;let a=new R;return a.add(lv(e,t.theme).build({ao:0}),r.object),{...r,object:a}}function ry(e,t,n){let r=(mv[e]??(()=>ey(e)))(gv(e,{theme:t,seed:n},!0));if(r instanceof G)return r.geometry(.2);let i=[];r.object.updateMatrixWorld(!0),r.object.traverse(e=>{if(!e.isMesh||e.isInstancedMesh)return;let t=(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrixWorld);for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);t.attributes.color&&i.push(t)});let a=i.length?mp(i,!1):ey(e).geometry();return r.dispose?.(),om(r.object),a}var iy={value:0};function ay(e,t,n){let r=new fi(e,t,n,et);return r.wrapS=r.wrapT=he,r.magFilter=rn,r.minFilter=on,r.generateMipmaps=!0,r.needsUpdate=!0,r}var oy={value:function(){let e=new Uint8Array(262144),t=(e,t,n)=>{let r=Math.imul(e+1,374761393)^Math.imul(t+7,668265263)^Math.imul(n+3,0x4bf19f61);return r=Math.imul(r^r>>>13,0x4bf19f61),(((r=Math.imul(r^r>>>15,0x85ebca77))^r>>>16)>>>0)/4294967296},n=(e,n,r,i)=>{let a=e/256*r,o=n/256*r,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(s+1)%r,m=(c+1)%r,h=t(s,c,i)*(1-d)+t(p,c,i)*d,g=t(s,m,i)*(1-d)+t(p,m,i)*d;return h*(1-f)+g*f};for(let t=0;t<256;t++)for(let r=0;r<256;r++){let i=(t*256+r)*4;e[i]=255*(n(r,t,32,0)*.5+n(r,t,64,1)*.25+n(r,t,128,2)*.125+n(r,t,256,3)*.0625),e[i+1]=255*n(r,t,32,4),e[i+2]=255*n(r,t,64,5),e[i+3]=255}return ay(e,256,256)}()},sy=`
uniform sampler2D uNz;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ return texture2D(uNz,p*.03125).g; }
float fbm(vec2 p){ return texture2D(uNz,p*.03125).r; }
vec3 hsl(float h,float s,float l){ vec3 k=clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.); return l+s*(k-.5)*(1.-abs(2.*l-1.)); }
`;function Y(e){let t=!!e.add,n=e.blend??t,r=`uniform float uTime; varying vec2 vUv; varying vec3 vC; varying vec3 vW; varying vec3 vN; varying vec3 vV;
${sy}
${Object.entries(e.u??{}).map(([e,t])=>{var n;return`uniform ${(n=t.value)instanceof O||n instanceof L?`vec3`:n instanceof an?`vec2`:n instanceof fn?`vec4`:n instanceof ni?`mat4`:n?.isTexture?`sampler2D`:`float`} ${e};`}).join(`
`)}
${e.pars??``}`;return new h({uniforms:{...v.clone(z.fog),uTime:iy,uNz:oy,...e.u??{}},vertexColors:!!e.vc,fog:!0,transparent:n,depthWrite:e.depthWrite??!n,side:e.side??0,...t?cy:{},...e.defines?{defines:e.defines}:{},vertexShader:`#define VERT
#include <common>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
${r}
void main(){ vUv=uv; vec3 p=position; vC=vec3(1.); mat4 im=mat4(1.);
#ifdef USE_COLOR
 vC=color;
#endif
#ifdef USE_INSTANCING
 im=instanceMatrix;
#endif
#ifdef USE_INSTANCING_COLOR
 vC*=instanceColor;
#endif
 vN=normalize(mat3(modelMatrix)*mat3(im)*normal);
 ${e.vert??``}
 vec4 w=modelMatrix*im*vec4(p,1.); vW=w.xyz; vec4 mvPosition=viewMatrix*w; vV=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition;
 #include <logdepthbuf_vertex>
 #include <fog_vertex>
}`,fragmentShader:`#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
${r}
void main(){
 #include <logdepthbuf_fragment>
 vec3 col=vec3(1.); float a=1.;
 ${e.frag}
 gl_FragColor=${t?`vec4(col,clamp(max(col.r,max(col.g,col.b))*a*${(e.occ??.35).toFixed(2)},0.,1.))`:`vec4(col,a)`};
 ${t?ly:`#include <fog_fragment>`}
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})}var cy={blending:5,blendSrc:201,blendDst:205,blendEquation:100,premultipliedAlpha:!0},ly=`
#ifdef USE_FOG
#ifdef FOG_EXP2
 gl_FragColor*=exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
#else
 gl_FragColor*=1.-smoothstep(fogNear,fogFar,vFogDepth);
#endif
#endif`,uy=new en({vertexColors:!0}),dy=new ii({vertexColors:!0,roughness:.42,metalness:.12}),fy=new ii({vertexColors:!0,roughness:.5,metalness:0}),py=new ii({vertexColors:!0,roughness:.8,side:2,flatShading:!0});for(let e of[uy,dy,fy,py])e.userData.shared=!0;function my(e,t,n=!1){let r=e.clone();return r.userData={},r.onBeforeCompile=e=>{e.uniforms.uShift=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uShift;`).replace(`#include <begin_vertex>`,n?`#include <begin_vertex>
float sc=cos(uShift), ss=sin(uShift); transformed.xz=mat2(sc,-ss,ss,sc)*transformed.xz;`:`#include <begin_vertex>
transformed.z-=uShift;`),n&&(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
{float nc=cos(uShift), ns=sin(uShift); objectNormal.xz=mat2(nc,-ns,ns,nc)*objectNormal.xz;}`))},r.customProgramCacheKey=()=>n?`gspin`:`gslide`,r}var hy=(e=1)=>Y({side:2,vc:!0,u:{uWind:{value:e}},vert:`float q=uv.y; float ph=position.x*.7+position.z*.9; p.y+=sin(uTime*(5.+8.*uWind)-q*7.+ph)*.28*q*uWind; p.x+=sin(uTime*(4.+5.*uWind)-q*5.+ph)*.22*q*uWind;`,frag:`col=vC*(.78+.32*sin(vUv.y*7.-uTime*(5.+8.*uWind)));`});function gy(e,t=.05){let n=e.clone();return n.userData={},n.onBeforeCompile=e=>{e.uniforms.uTime=iy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <project_vertex>`,`
vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition.y+=sin(uTime*2.1+mvPosition.x*.31+mvPosition.z*.27)*${t.toFixed(3)}; mvPosition.xz+=sin(uTime*1.3+mvPosition.xz*.2)*${(t*.7).toFixed(3)};
mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`)},n.customProgramCacheKey=()=>`gwob`+t,n}function _y(e={}){let t={uK:{value:1},uRep:{value:e.rep??6},uHot:{value:new O(e.hot??`#ffd27a`)},uCool:{value:new O(e.cool??`#ff3a06`)},uSp:{value:e.speed??1},uGain:{value:e.gain??1},uPos:{value:new L},uReach:{value:0}},n=Y({u:t,add:!0,occ:.85,side:2,vc:e.vc,frag:`
      float uKK=uK*(uReach>0.?mix(.22,1.,smoothstep(uReach,uReach*.35,distance(vW,uPos))):1.);
      float t=uTime*uSp, y=vUv.y; float n=fbm(vec2(vUv.x*uRep*.9,y*1.7-t*2.)); float n2=fbm(vec2(vUv.x*uRep*2.3+(n-.47)*1.6,y*3.2-t*3.3));
      float h=y/max(.05,uKK*(.45+1.15*n)); float f=smoothstep(1.05,.1,h+(n2-.47)*1.9*(.25+y))*smoothstep(0.,.04,y+.03)*(1.-smoothstep(.68,1.,y));
      vec3 c=mix(uCool,uHot,smoothstep(.15,.75,f)); c=mix(c,vec3(1.,.9,.6),smoothstep(.7,1.05,f*(1.12-.6*y)));
      ${e.card?`float ex=abs(fract(vUv.x)-.5)*2.; f*=smoothstep(1.,.15,ex/(.35+.75*smoothstep(0.,.45,y))+(n-.45)*.6);`:``}
      col=c*f*(.35+1.55*f)*uGain*vC;`});return Object.assign(n,{u:t})}function e2(e,t={}){let n={uK:{value:1},uReach:{value:t.reach??0},uFade:{value:t.fade??5},uHot:{value:new O(t.hot??`#ffc45c`)},uCool:{value:new O(t.cool??`#ff3206`)},uSp:{value:t.speed??1},uGain:{value:t.gain??1}},r=e.length,i=new Float32Array(r*12),a=new Float32Array(r*12),s=new Float32Array(r*8),c=new Float32Array(r*4),l=[],u=new L,d=new L;e.forEach((e,t)=>{u.subVectors(e.to,e.at);for(let n=0;n<4;n++){let r=n>>1,o=t*4+n;d.copy(e.at).addScaledVector(u,r).toArray(i,o*3),u.toArray(a,o*3),s[o*2]=(n&1)*.999+t*7%61,s[o*2+1]=r,c[o]=e.w}l.push(t*4,t*4+1,t*4+3,t*4,t*4+3,t*4+2)});let f=new o;f.setAttribute(`position`,new ue(i,3)),f.setAttribute(`normal`,new ue(a,3)),f.setAttribute(`uv`,new ue(s,2)),f.setAttribute(`aW`,new ue(c,1)),f.setIndex(l),f.computeBoundingSphere(),f.boundingSphere.radius+=1.5;let p=new di(f,Y({u:n,add:!0,occ:.85,side:2,pars:`varying vec3 vF;
#ifdef VERT
attribute float aW;
#endif`,vert:`vec3 cam=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz, ax=normal, foot=position-ax*uv.y; float ds=distance(cam,foot+ax*.4);
      float k=uK*smoothstep(uFade*.55,uFade,ds)*(uReach>0.?mix(.2,1.,smoothstep(uReach,uReach*.4,ds)):1.); k*=step(.03,k); float id=floor(uv.x);
      vec3 sd=normalize(cross(ax,cam-foot)); p=foot+ax*(uv.y*k*(.86+.14*sin(uTime*9.+id*2.4)))+sd*((fract(uv.x)*1.001-.5)*aW*min(k*1.3,1.)); vF=vec3((fract(uv.x)*1.001-.5)*2.,uv.y,id*1.37);`,frag:`float t=uTime*uSp, y=vF.y; float n=fbm(vec2(vF.x*.9+vF.z,y*1.5-t*2.6)); float x=vF.x+(n-.47)*2.3*y*(1.3-y);
      float n2=fbm(vec2(x*2.1+vF.z*3.,y*3.1-t*4.4)); float w=(.2+.62*smoothstep(0.,.4,y))*sqrt(max(0.,1.-y));
      float f=smoothstep(1.05,.12,abs(x)/max(w,.02)*.8+(n2-.47)*1.7*(.35+y)+y*y*.45)*smoothstep(0.,.03,y);
      vec3 c=mix(uCool,uHot,smoothstep(.12,.72,f)); c=mix(c,vec3(1.,.9,.6),smoothstep(.7,1.05,f*(1.1-.55*y))); col=c*f*(.3+1.25*f)*uGain;`}));return p.renderOrder=9,Object.assign(p,{u:n})}function t2(e,t={}){let n={uCol:{value:new O(e)},uK:{value:1},uGain:{value:t.gain??1},uRings:{value:t.rings??0},uPow:{value:t.power??2}},r=Y({u:n,add:!0,side:2,frag:`
      vec3 V=normalize(cameraPosition-vW); float e=pow(abs(dot(V,normalize(vN))),uPow);
      float l=(1.-vUv.y)*(1.-vUv.y)*.8+.2*(1.-vUv.y);
      float r=1.+uRings*smoothstep(.75,1.,sin((vUv.y*9.-uTime*1.4)*6.283));
      col=uCol*e*l*r*uGain*uK;`});return Object.assign(r,{u:n})}function n2(e,t={}){let n={uCol:{value:new O(e)},uK:{value:1},uHead:{value:-1e5},uPitch:{value:t.pitch??6},uSp:{value:t.speed??1},uGain:{value:t.gain??2.4},uBase:{value:t.base??.25},uRb:{value:t.rainbow??0}},r=Y({u:n,side:t.side??2,vc:!0,frag:`
      float d=abs(vUv.x-.5)*2., f; vec3 c=uRb>0.?hsl(fract(vUv.y*uRb-uTime*.12),1.,.55):uCol;
      ${t.mode===`chev`?`float q=fract((vUv.y+d*uPitch*.42)/uPitch-uTime*uSp); float w=max(fwidth(vUv.y)/uPitch*1.5,.02); f=smoothstep(.0,w,q)*smoothstep(.5+w,.5,q)*smoothstep(1.,.93,d); f=mix(f,.4,smoothstep(.25,.6,w)); col=mix(c*.07,c*uGain,f*max(uBase,uK));`:t.mode===`solid`?`f=1.; col=c*uGain*uK;`:`float q=fract(vUv.y/uPitch-uTime*uSp); f=uBase+pow(q,5.)*smoothstep(1.,.97,q)*uK; col=c*uGain*f;`}
      col+=(c+.12)*uGain*.65*exp(-abs(vUv.y-uHead)*.28)*uK; col*=vC;`});return Object.assign(r,{u:n})}var r2={brick:`float r=floor(m.x/.3); vec2 b=vec2(m.x/.3,m.y/.72+.5*mod(r,2.)); vec2 f=fract(b), id=floor(b); vec2 e=min(f,1.-f)*vec2(.3,.72); float mo=smoothstep(.012,.035,min(e.x,e.y)); float h=h2(id); alb=mix(uB,uA*(.68+.62*h),mix(.86,mo,det)); alb*=1.+det*(.16*smoothstep(.0,.12,f.x)-.2*smoothstep(.8,1.,f.x)); alb*=.85+.3*fbm(m*1.4);`,rock:`m.x=abs(vUv.x-.5)*uPer; float n=fbm(m*.55+3.), k=fbm(m*2.7); alb=mix(uA,uB,smoothstep(.3,.7,n))*(.55+.95*mix(.5,k,det)); float cr=abs(vn(m*vec2(.8,.5)+k*1.6)-.5); alb*=1.-.3*det*smoothstep(.07,.0,cr);`,plank:`float r=floor(m.x/.42); vec2 b=vec2(m.x/.42,m.y/3.1+h1(r)); vec2 f=fract(b), id=floor(b); float g=smoothstep(.0,.06,min(f.x,1.-f.x))*smoothstep(.0,.012,min(f.y,1.-f.y)); float gr=fbm(vec2(m.x*9.,m.y*.8)+h2(id)*20.); alb=mix(uA,uB,h2(id))*(.65+.6*mix(.5,gr,det))*mix(.9,g,det*.85+.1);`,panel:`vec2 b=vec2(m.x/1.5,m.y/2.4); vec2 f=fract(b), e=min(f,1.-f)*vec2(1.5,2.4); float seam=smoothstep(.015,.05,min(e.x,e.y)); vec2 rv=fract(m/.4)-.5; float edge=step(min(e.x,e.y),.2); float riv=edge*smoothstep(.17,.1,length(rv)); alb=mix(uA,uB,step(.5,h2(floor(b)))*.35)*(.85+.25*h2(floor(b)))*mix(.92,seam,det)*(1.+riv*.5*det); alb*=.8+.35*fbm(m*.7);`,ice:`m.x=abs(vUv.x-.5)*uPer; vec2 q=m*.42; q+=.55*vec2(vn(q*1.7),vn(q*1.7+9.)); vec2 id=floor(q), f=fract(q); float tri=step(f.y,f.x); float h=h2(id+tri*.37); float ed=min(min(min(f.x,1.-f.x),min(f.y,1.-f.y)),abs(f.x-f.y)*.7); alb=mix(uA,uB,h*h)*(.75+.5*vn(m*.8)); emi=uB*(smoothstep(.022,.0,ed)*.4*det+smoothstep(.16,.0,ed)*.09)+uB*pow(vn(m*.3+uTime*.05),3.)*.3; vec3 V=normalize(cameraPosition-vW); emi+=uB*pow(1.-abs(dot(V,normalize(vN))),3.)*.18;`,plain:`alb=uA*(.85+.3*fbm(m*.8));`,gravel:`alb=mix(uA,uB,h2(floor(m*5.5)))*(.6+.7*mix(.5,vn(m*7.),det));`,tile:`vec2 b=m/vec2(.9,1.15); vec2 f=fract(b+vec2(0,.5*mod(floor(b.x),2.))), e=min(f,1.-f)*vec2(.9,1.15); float j=smoothstep(.02,.07,min(e.x,e.y)); float h=h2(floor(b+vec2(0,.5*mod(floor(b.x),2.)))); alb=mix(uB,uA*(.75+.45*h),mix(.9,j,det))*(.85+.3*fbm(m*2.));`};function i2(e,t,n,r,i={}){return Y({vc:!0,side:i.side??0,u:{uA:{value:new O(t)},uB:{value:new O(n)},uPer:{value:r},uNear:{value:i.near??.35},...i.u??{}},frag:`vec2 m=vec2(vUv.x*uPer,vUv.y); vec2 w2=fwidth(m); float det=smoothstep(.34,.06,max(w2.x,w2.y)); vec3 alb=uA, emi=vec3(0.);
      ${r2[e]} ${i.extra??``}
      col=alb*(vC+uNear*exp(vV.z*.2))+emi;`})}function a2(e,t){let n=e.clone();return n.userData={},n.onBeforeCompile=e=>{e.uniforms.uTime=iy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float ph=0.;
#ifdef USE_INSTANCING
 ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*.9;
#endif
float tw=clamp(.5+transformed.z/${t.len.toFixed(2)},0.,1.); transformed.${t.y?`y`:`x`}+=sin(uTime*${t.speed.toFixed(2)}-transformed.z*${t.k.toFixed(2)}+ph)*${t.amp.toFixed(3)}*tw*tw;`)},n.customProgramCacheKey=()=>`gswim`+JSON.stringify(t),n}var o2={soft:`float d=length(q); float g=smoothstep(1.,0.,d); m=g*g*(.6+1.6*smoothstep(.35,0.,d)); `,smoke:`float d=length(q); float n=fbm(q*1.6+vR*31.+uTime*.12); m=smoothstep(1.,.15,d+(n-.5)*.9); lit=.62+.5*smoothstep(-.8,.9,q.y+n*.6);`,streak:`float e=1.-abs(q.x); m=e*e*smoothstep(-1.,.6,q.y)*smoothstep(1.,.8,q.y); `,petal:`vec2 z=q*vec2(1.25,1.); float r=length(z)+.35*smoothstep(.35,0.,abs(q.x))*smoothstep(.45,1.,q.y); m=step(r,.92); lit=vLit*(.82+.25*(1.-q.y)*.5);`,paper:`m=step(abs(q.x),.62); lit=vLit;`,bubble:`float d=length(q); float rim=smoothstep(.62,.97,d)*step(d,1.); float hi=smoothstep(.22,.05,length(q-vec2(-.38,.42)))+.5*smoothstep(.16,.03,length(q-vec2(.42,-.45))); m=rim*.75+hi+.05*step(d,1.); tintc=mix(vec3(1.),hsl(fract(.5+.35*q.y+.25*q.x+vR+uTime*.1),.9,.72),.75);`,star:`vec2 z=abs(q); float g=max(0.,1.-length(q)); float r=max(0.,1.-z.x*9.)*max(0.,1.-z.y)+max(0.,1.-z.y*9.)*max(0.,1.-z.x); m=g*g*g*1.2+r*r;`,ring:`float d=length(q); m=smoothstep(.72,.92,d)*smoothstep(1.,.95,d);`,drop:`float d=length(q); m=smoothstep(1.,.3,d); lit=.75+.6*smoothstep(.55,.1,length(q-vec2(-.25,.35)));`,snow:`float d=length(q); m=smoothstep(1.,.2,d);`},X=class{mesh;u={uK:{value:1},uAmt:{value:1},uStart:{value:-1e6},uMove:{value:new L},uTint:{value:new O(1,1,1)}};constructor(e){let t=e.shape??`soft`,n=t===`petal`||t===`paper`,r=t===`streak`,i=e.add??!(n||t===`smoke`||t===`bubble`||t===`drop`||t===`snow`),a=new cr;a.setAttribute(`position`,new st([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.instanceCount=e.n;let o=new Float32Array(e.n*4),s=new Float32Array(e.n*4),c=new Float32Array(e.n*4),l=new Float32Array(e.n*4),u={p:new L,v:new L,c:new O,life:2,delay:0,size:.3,grow:1,spin:0},d=new ht,f=new L;for(let t=0;t<e.n;t++)u.p.set(0,0,0),u.v.set(0,0,0),u.c.set(1,1,1),u.life=2,u.delay=0,u.size=.3,u.grow=1,u.spin=0,e.init(t,u),d.expandByPoint(u.p),f.copy(u.v).multiplyScalar(e.drag?1/e.drag:u.life).add(u.p),d.expandByPoint(f),f.y+=(e.grav??0)*.5*u.life*u.life,d.expandByPoint(f),u.p.toArray(o,t*4),o[t*4+3]=u.life,u.v.toArray(s,t*4),s[t*4+3]=u.delay,c.set([u.c.r,u.c.g,u.c.b,u.size],t*4),l.set([(t+.5)/e.n,u.grow,u.spin,t*.6180339%1],t*4);a.setAttribute(`aA`,new mt(o,4)),a.setAttribute(`aB`,new mt(s,4)),a.setAttribute(`aC`,new mt(c,4)),a.setAttribute(`aD`,new mt(l,4));let p=e.loop??!0,m=e.near??[1.2,5],g={uPh:{value:new fn(e.grav??0,e.drag??0,e.sway??0,e.len??.06)},uFd:{value:new fn(Math.max(.001,e.fin??.1),1-(e.fout??.4),m[0],m[1])},uLk:{value:new L(e.glow??1,e.alpha??1,e.occ??.5)}},_=new h({uniforms:{...v.clone(z.fog),uTime:iy,uNz:oy,...g,...this.u},fog:!0,transparent:!n,depthWrite:n,side:2,...i?cy:{},vertexShader:`#include <common>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
attribute vec4 aA; attribute vec4 aB; attribute vec4 aC; attribute vec4 aD;
uniform float uTime,uK,uAmt,uStart; uniform vec3 uMove; uniform vec4 uPh,uFd; varying vec2 vQ; varying vec4 vCol; varying float vR; varying float vLit;
void main(){
 float life=aA.w, age=${e.static?`0.`:p?`mod(uTime+aB.w,life)`:`uTime-uStart-aB.w`};
 float k=${e.static?`.5`:`clamp(age/life,0.,1.)`}; float on=step(aD.x,uAmt)${p||e.static?``:`*step(0.,age)*step(age,life)`};
 ${e.drag?`float dg=(1.-exp(-uPh.y*age))/uPh.y;`:`float dg=age;`}
 vec3 p=aA.xyz+uMove+aB.xyz*dg; vec3 vel=aB.xyz${e.drag?`*exp(-uPh.y*age)`:``};
 p.y+=uPh.x*.5*age*age; vel.y+=uPh.x*age;
 ${e.sway?`float w=uTime*(.5+aD.w)+aD.w*40.; p+=uPh.z*vec3(sin(w),.45*sin(w*1.3+2.),cos(w*.83+1.));`:``}
 float fade=${e.static?`1.`:`smoothstep(0.,uFd.x,k)*(1.-smoothstep(uFd.y,1.,k))`};
 float size=aC.w*mix(1.,aD.y,k)*on; vQ=position.xy; vR=aD.w; vLit=1.; vCol=vec4(aC.rgb,fade*uK);
 vec4 mvPosition;
 ${n?`float an=aD.z*(${p?`uTime`:`age`})+aD.w*6.283, b=an*.73+aD.w*20.; vec3 ax=vec3(cos(an),sin(an)*.6,sin(an)*.8), ay=normalize(vec3(sin(b)*.7,cos(b),sin(b)*.7)); ay=normalize(ay-ax*dot(ax,ay)/dot(ax,ax));
 vec3 nn=normalize(cross(ax,ay)); vLit=.72+.42*abs(nn.y)+.12*nn.x; mvPosition=viewMatrix*modelMatrix*vec4(p+(normalize(ax)*position.x+ay*position.y)*size,1.);`:r?`mvPosition=viewMatrix*modelMatrix*vec4(p,1.); vec3 vv=mat3(viewMatrix)*mat3(modelMatrix)*vel*uPh.w;
 vec3 sd=normalize(cross(vv+vec3(1e-4),mvPosition.xyz)); mvPosition.xyz+=sd*position.x*size+vv*(position.y*.5-.5)*on;`:`mvPosition=viewMatrix*modelMatrix*vec4(p,1.); ${t===`smoke`?`vCol.a*=smoothstep(uFd.z,uFd.w,-mvPosition.z); size*=step(.015,vCol.a);`:``} float an=aD.z*age+aD.w*6.283; ${t===`smoke`?`mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an)); mvPosition.xy+=ro*position.xy*size; vQ=position.xy;`:`mvPosition.xy+=position.xy*size;`}`}
  gl_Position=projectionMatrix*mvPosition;
 #include <logdepthbuf_vertex>
 #include <fog_vertex>
}`,fragmentShader:`#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
${sy}
uniform float uTime; uniform vec3 uTint,uLk; varying vec2 vQ; varying vec4 vCol; varying float vR; varying float vLit;
void main(){
 #include <logdepthbuf_fragment>
 vec2 q=vQ; float m=0., lit=1.; vec3 tintc=vec3(1.); ${o2[t]}
 float al=m*vCol.a*uLk.y;
 ${n?`if(al<.4) discard;`:``}
 vec3 c=vCol.rgb*uTint*tintc*lit*uLk.x;
 ${i?`gl_FragColor=vec4(c*al,min(1.,al*uLk.z));`+ly:`gl_FragColor=vec4(c,${n?`1.`:`min(al,1.)`});
#include <fog_fragment>`}
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});this.mesh=new di(a,_),a.boundingSphere=d.expandByScalar(1.5+(e.sway??0)).getBoundingSphere(new le),this.mesh.frustumCulled=!e.follow,this.mesh.renderOrder=i?8:n?0:7,p||(this.mesh.visible=!1)}fire(){this.u.uStart.value=iy.value,this.mesh.visible=!0}clear(){this.u.uStart.value=-1e6,this.mesh.visible=!1}};function s2(e,t,n,r,i={}){let a=i.step??1,s=i.closed??!0,c=Math.max(1,Math.ceil((n-t)/a)),l=(typeof r==`function`?r(t,0):r).length,u=s?l+1:l,d=[],f=[],p=[],m=[],h=[],g={},_=new O;for(let a=0;a<=c;a++){let o=t+(n-t)*a/c;lt(e,o,g),h.push(!i.keep||i.keep(o,g.flags));let s=typeof r==`function`?r(o,a/c):r;for(let e=0;e<u;e++){let[t,n]=s[e%l];d.push(g.x+g.rx*t+g.ux*n,g.y+g.ry*t+g.uy*n,g.z+g.rz*t+g.uz*n),f.push(e/(u-1),o);let r=typeof i.color==`function`?i.color(o,e):i.color??`#ffffff`;typeof r==`string`?_.set(r):_.copy(r),p.push(_.r,_.g,_.b)}if(a>0&&h[a]&&h[a-1])for(let e=0;e<u-1;e++){let t=(a-1)*u+e,n=t+u;i.inward?m.push(t,t+1,n,n,t+1,n+1):m.push(t,n,t+1,n,n+1,t+1)}}let v=new o;return v.setAttribute(`position`,new st(d,3)),v.setAttribute(`uv`,new st(f,2)),v.setAttribute(`color`,new st(p,3)),v.setIndex(m),i.flat&&(v=v.toNonIndexed()),v.computeVertexNormals(),v}var c2=(e,t=16,n=0,r=0)=>Array.from({length:t},(i,a)=>{let o=a/t*Math.PI*2;return[n+Math.cos(o)*e,r+Math.sin(o)*e]}),l2=new L,u2=new L,d2=new L;function f2(e,t=new ni){return l2.set(e.rx,e.ry,e.rz),u2.set(e.ux,e.uy,e.uz),d2.set(-e.tx,-e.ty,-e.tz),t.makeBasis(l2,u2,d2).setPosition(e.x,e.y,e.z)}function p2(e,t=new ni){let n=Math.cos(e.heading),r=Math.sin(e.heading);return l2.set(r,0,n),u2.set(0,1,0),d2.set(-n,0,r),t.makeBasis(l2,u2,d2).setPosition(e.x,e.y,e.z)}var m2=1.15,h2={},g2=new L,_2=class{ctx;object=new R;track;p;s0;s1;len;q;side;size;floating;rnd;ups=[];outs=[];done=new Set;prev=NaN;constructor(e){this.ctx=e,this.track=e.c.track,this.p=e.item.p,this.s0=e.s0,this.s1=Math.max(e.s1,e.s0),this.len=this.s1-this.s0,this.q=e.quality,this.side=(this.p.side??1)<0?-1:1,this.size=this.p.size??1,this.floating=e.ground.floating,this.rnd=gt(e.seed)}r(e,t){return e+(t-e)*this.rnd()}by(e,t,n=t){return this.q===0?e:this.q===1?t:n}add(e,t=this.object){return t.add(e),e}on(e){this.ups.push(e)}onReset(e){this.outs.push(e)}frame(e,t=h2){return lt(this.track,e,t)}at(e,t=`rail`,n=this.object){let r=new R;return r.matrixAutoUpdate=!1,this.move(r,e,t),n.add(r),r}move(e,t,n=`rail`){lt(this.track,t,h2),(n===`rail`?f2:p2)(h2,e.matrix),e.matrixWorldNeedsUpdate=!0}pt(e,t,n,r=0,i=new L){let a=lt(this.track,e,h2);return i.set(a.x+a.rx*t+a.ux*n-a.tx*r,a.y+a.ry*t+a.uy*n-a.ty*r,a.z+a.rz*t+a.uz*n-a.tz*r)}dir(e,t,n,r,i=new L){let a=lt(this.track,e,h2);return i.set(a.rx*t+a.ux*n-a.tx*r,a.ry*t+a.uy*n-a.ty*r,a.rz*t+a.uz*n-a.tz*r)}headUp(e,t=0,n=m2){let r=lt(this.track,e,h2),i=Math.cos(r.heading),a=Math.sin(r.heading),o=r.rx*t+r.ux*n,s=r.ry*t+r.uy*n,c=r.rz*t+r.uz*n;return[o*a+c*i,s,-o*i+c*a]}ground(e,t=0,n=0){let r=lt(this.track,e,h2),i=Math.cos(r.heading),a=Math.sin(r.heading);return this.floating?-1e3:Math.min(-.6,this.ctx.ground.surface(r.x+a*t-i*n,r.z+i*t+a*n)-r.y)}tta(e,t=this.s0){return(t-e.rider)/Math.max(4,Math.abs(e.v))}cue(e,t,n=this.s0,r=0){if(!e.riding||this.done.has(t))return!1;let i=this.tta(e,n);return i>r?!1:(this.done.add(t),i>-.6||this.prev<n&&e.rider>=n)}inside(e,t=6,n=this.s0,r=this.s1){return de(Math.min(e.rider-n,r-e.rider)/t+.5)}near(e,t){return e.rider>this.s0-t&&e.rider<this.s1+t}update(e){for(let t of this.ups)t(e);this.prev=e.rider}reset(){this.done.clear(),this.prev=NaN;for(let e of this.outs)e()}};function e4(e,t=0,n=new O){let r=or[e]??`#ffffff`;return r===`rainbow`?n.setHSL((t%1+1)%1,1,.56):n.set(r)}var t4=(e,t=0)=>`#`+e4(e,t).getHexString(),n4=(e,t,n)=>`#`+new O(e).lerp(new O(t),n).getHexString(),r4=(e,t)=>t<0?n4(e,`#000000`,-t):n4(e,`#ffffff`,t),Z=class extends im{raw(e,t=`smooth`,n={}){let r=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&e!==`color`&&r.deleteAttribute(e);let i=n.s??1,a=new ni().compose(g2.set(...n.at??[0,0,0]).clone(),new k().setFromEuler(new _(...(n.rot??[0,0,0]).map(e=>e*Math.PI/180))),typeof i==`number`?new L(i,i,i):new L(...i));return r.applyMatrix4(a),a.determinant()<0&&function(e){for(let t of Object.keys(e.attributes)){let n=e.attributes[t],r=n.array,i=n.itemSize;for(let e=0;e<n.count;e+=3)for(let t=0;t<i;t++){let n=(e+1)*i+t,a=(e+2)*i+t,o=r[n];r[n]=r[a],r[a]=o}}}(r),this.parts[t].push(r),e.dispose(),this}done(e={}){return this.build({shadow:e.shadow,materials:{metal:dy,smooth:fy,...e.glow?{glow:e.glow}:{},...e.solid?{solid:e.solid}:{}}})}geometry(){let e=Object.values(this.parts).flat();return e.length===1?e[0]:mp(e,!1)}},i4=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i);function Q(e,t={}){let n=t.seg??12,r=t.sub??3,i=(e.length-1)*r+1,a=new L(...t.up??[0,1,0]),s=t=>e[sn(t,0,e.length-1)],c=[],l=[],u=[],d=[],f=[],p=[],m=[];for(let n=0;n<i;n++){let i=n/r,a=Math.min(e.length-2,Math.floor(i)),o=i-a,c=s(a-1),l=s(a),u=s(a+1),h=s(a+2),g=e=>i4(e(c),e(l),e(u),e(h),o);d.push(new L(g(e=>e.at[0]),g(e=>e.at[1]),g(e=>e.at[2]))),f.push([Math.max(.001,g(e=>e.w)),Math.max(.001,g(e=>e.h)),Math.max(.001,g(e=>e.hb??e.h)),ui(l.roll??0,u.roll??0,o)]);let _=t.color??`#888888`,v=t.belly;p.push(new O(l.c??_).lerp(new O(u.c??_),o)),m.push(new O(l.cb??v??l.c??_).lerp(new O(u.cb??v??u.c??_),o))}let h=new L,g=new L,_=new L,v=new O,y=t.pow??1;for(let e=0;e<i;e++){h.copy(d[Math.min(i-1,e+1)]).sub(d[Math.max(0,e-1)]).normalize(),g.copy(a).addScaledVector(h,-a.dot(h)),g.lengthSq()<1e-4&&g.set(0,0,1).addScaledVector(h,-h.z),g.normalize(),_.crossVectors(h,g).normalize();let[r,o,s,b]=f[e];for(let a=0;a<=n;a++){let f=a/n*Math.PI*2,h=Math.cos(f),x=Math.sin(f),S=b*Math.PI/180,C=Math.sign(h)*Math.abs(h)**y*r,w=Math.sign(x)*Math.abs(x)**y*(x>0?o:s),T=C*Math.cos(S)-w*Math.sin(S),E=C*Math.sin(S)+w*Math.cos(S);if(c.push(d[e].x+_.x*T+g.x*E,d[e].y+_.y*T+g.y*E,d[e].z+_.z*T+g.z*E),v.copy(m[e]).lerp(p[e],de((x+.55)/.9)),t.paint?.(e/(i-1),f,v),l.push(v.r,v.g,v.b),e&&a<n){let t=(e-1)*(n+1)+a,r=t+n+1;u.push(t,r,t+1,r,r+1,t+1)}}}if(t.caps??!0)for(let e of[0,i-1]){let t=c.length/3;c.push(d[e].x,d[e].y,d[e].z),v.copy(m[e]).lerp(p[e],.5),l.push(v.r,v.g,v.b);for(let r=0;r<n;r++){let i=e*(n+1)+r;e?u.push(i+1,i,t):u.push(i,i+1,t)}}let b=new o;b.setAttribute(`position`,new st(c,3)),b.setAttribute(`color`,new st(l,3)),b.setIndex(u),b.computeVertexNormals();let x=b.attributes.normal;for(let e=0;e<i;e++){let t=e*(n+1),r=t+n;g2.set(x.getX(t)+x.getX(r),x.getY(t)+x.getY(r),x.getZ(t)+x.getZ(r)).normalize(),x.setXYZ(t,g2.x,g2.y,g2.z),x.setXYZ(r,g2.x,g2.y,g2.z)}return b}var a4=class{length;mesh;pts;up=new L(0,1,0);rest;rn;rows;row;fr;constructor(e,t,n,r={}){this.length=e;let i=r.seg??12,a=r.sub??3;this.row=i+1,this.rows=(n.length-1)*a+1,this.level=r.level??0;let o=Q(n.map((t,r)=>({...t,at:[0,0,e*r/(n.length-1)]})),{...r,seg:i,sub:a});this.rest=o.attributes.position.array.slice(),this.rn=o.attributes.normal.array.slice(),this.fr=new Float32Array(this.rows*12),this.mesh=new di(o,r.mat??fy),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.pts=Array.from({length:t},(n,r)=>new L(0,0,e*r/(t-1)))}level;bezier(e,t,n,r){let i=this.pts.length;for(let a=0;a<i;a++){let o=a/(i-1),s=1-o;this.pts[a].set(0,0,0).addScaledVector(e,s*s*s).addScaledVector(t,3*s*s*o).addScaledVector(n,3*s*o*o).addScaledVector(r,o*o*o)}return this}pose(){let e=this.pts.length,t=this.pts,n=this.fr,r=this.mesh.geometry,i=r.attributes.position.array,a=r.attributes.normal.array;s4.copy(this.up);for(let r=0;r<this.rows;r++){let i=r/(this.rows-1)*(e-1),a=Math.min(e-2,Math.floor(i)),o=i-a,s=t[Math.max(0,a-1)],c=t[a],l=t[a+1],u=t[Math.min(e-1,a+2)],d=o*o,f=d*o,p=.5*(-o+2*d-f),m=.5*(2-5*d+3*f),h=.5*(o+4*d-3*f),g=.5*(f-d),_=.5*(-1+4*o-3*d),v=.5*(-10*o+9*d),y=.5*(1+8*o-9*d),b=.5*(3*d-2*o);o4.set(0,0,0).addScaledVector(s,p).addScaledVector(c,m).addScaledVector(l,h).addScaledVector(u,g),c4.set(0,0,0).addScaledVector(s,_).addScaledVector(c,v).addScaledVector(l,y).addScaledVector(u,b),c4.lengthSq()<1e-8&&c4.set(0,0,1),c4.normalize();let x=r*12;n[x]=o4.x,n[x+1]=o4.y,n[x+2]=o4.z,s4.addScaledVector(this.up,this.level),s4.addScaledVector(c4,-s4.dot(c4)),s4.lengthSq()<1e-5&&s4.set(c4.y,c4.z,c4.x).addScaledVector(c4,-(c4.x*c4.y+c4.y*c4.z+c4.z*c4.x)),s4.normalize(),o4.crossVectors(s4,c4),n[x+3]=o4.x,n[x+4]=o4.y,n[x+5]=o4.z,n[x+6]=s4.x,n[x+7]=s4.y,n[x+8]=s4.z,n[x+9]=c4.x,n[x+10]=c4.y,n[x+11]=c4.z}let o=this.rest.length/3,s=this.rows*this.row;for(let e=0;e<o;e++){let t=(e<s?Math.floor(e/this.row):e-s?this.rows-1:0)*12,r=e*3,o=this.rest[r],c=this.rest[r+1],l=this.rn[r],u=this.rn[r+1],d=this.rn[r+2];for(let e=0;e<3;e++)i[r+e]=n[t+e]+n[t+3+e]*o+n[t+6+e]*c,a[r+e]=n[t+3+e]*l+n[t+6+e]*u+n[t+9+e]*d}r.attributes.position.needsUpdate=r.attributes.normal.needsUpdate=!0}frame(e,t){let n=Math.round(sn(e,0,1)*(this.rows-1))*12,r=this.fr;return t.set(r[n+3],r[n+6],r[n+9],r[n],r[n+4],r[n+7],r[n+10],r[n+1],r[n+5],r[n+8],r[n+11],r[n+2],0,0,0,1)}},o4=new L,s4=new L,c4=new L,l4=new ni;function u4(e,t,n,r=0,i){c4.copy(n).sub(t);let a=c4.length()||1;c4.divideScalar(a),i?s4.copy(i):s4.set(0,1,0),s4.addScaledVector(c4,-s4.dot(c4)),s4.lengthSq()<1e-4&&s4.set(1,0,0).addScaledVector(c4,-c4.x),s4.normalize(),o4.crossVectors(s4,c4),e.position.copy(t),e.quaternion.setFromRotationMatrix(l4.makeBasis(o4,s4,c4)),r&&(e.scale.z=a/r)}function d4(e,t,n,r,i,a){c4.copy(t).sub(e);let o=c4.length()||1;c4.divideScalar(o);let s=Math.min(o,(n+r)*.999),c=sn((n*n-r*r+s*s)/(2*s),-n,n),l=Math.sqrt(Math.max(0,n*n-c*c));return s4.copy(i).addScaledVector(c4,-i.dot(c4)).normalize(),a.copy(e).addScaledVector(c4,c*o/s).addScaledVector(s4,l)}function f4(e,t=e.s0){if(e.dir(t,0,1,0).y<.8){let n=e.at(t),r=new R;return n.add(r),{o:r,W:n.matrix.clone(),low:()=>-3.4,stand(e,t,r,i){n.add(new Z().ball(i*1.15,`#8a8178`,{at:[e,r-i*.5,t],s:[1,.48,1],detail:1}).done())}}}let n=e.at(t,`up`),r=e.headUp(t),i=new R,a=r[1]-m2;return i.position.set(r[0],a,r[2]),n.add(i),i.updateMatrix(),{o:i,W:new ni().multiplyMatrices(n.matrix,i.matrix),low:(n,i=0)=>e.ground(t,n+r[0],i+r[2])-a,stand(i,o,s,c){let l=new Z;t3(e,l,t,i+r[0],o+r[2],s+a,c),n.add(l.done())}}}var p4=new _n;function m4(e,t,n,r,i,a={}){let o=new gr(t,n,Math.max(1,r));o.count=r;let s=new O;for(let e=0;e<r;e++){p4.position.set(0,0,0),p4.rotation.set(0,0,0),p4.scale.set(1,1,1);let t=i(e,p4);p4.updateMatrix(),o.setMatrixAt(e,t?h4.multiplyMatrices(t,p4.matrix):p4.matrix),a.color&&(s.set(1,1,1),a.color(e,s),o.setColorAt(e,s))}return o.castShadow=a.shadow??!1,o.receiveShadow=a.shadow??!1,(a.parent??e.object).add(o),o.computeBoundingSphere(),o}var h4=new ni;function g4(e,t,n,r,i,a={}){let o=a.a??e.s0,s=a.b??e.s1,c=Math.max(1,Math.floor((s-o)/r+.001)+1),l=a.per??1,u=new ni,d=e=>Math.min(s,o+Math.floor(e/l)*r);return m4(e,t,n,c*l,(t,n)=>{let r=d(t);return(a.mode===`up`?p2:f2)(e.frame(r),u),i?.(t,n,r),u},{shadow:a.shadow,color:a.color?(e,t)=>a.color(e,t,d(e)):void 0})}var _4=class{n;grav;bounce;mesh;pos=[];vel=[];rot=[];w=[];scale=[];live;floor;constructor(e,t,n,r=-9.8,i=.25){this.n=e,this.grav=r,this.bounce=i,this.mesh=new gr(t,n,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.live=new Uint8Array(e),this.floor=new Float32Array(e).fill(-1e6);for(let t=0;t<e;t++)this.pos.push(new L),this.vel.push(new L),this.rot.push(new _),this.w.push(new L),this.scale.push(new L(1,1,1))}put(e){p4.position.copy(this.pos[e]),p4.rotation.copy(this.rot[e]),p4.scale.copy(this.scale[e]),p4.updateMatrix(),this.mesh.setMatrixAt(e,p4.matrix)}set(e,t){t.decompose(this.pos[e],p4.quaternion,this.scale[e]),this.rot[e].setFromQuaternion(p4.quaternion),this.mesh.setMatrixAt(e,t)}sync(){this.mesh.instanceMatrix.needsUpdate=!0}step(e){let t=!1;for(let n=0;n<this.n;n++){if(!this.live[n])continue;t=!0;let r=this.pos[n],i=this.vel[n],a=this.w[n],o=this.rot[n];i.y+=this.grav*e,r.addScaledVector(i,e),o.x+=a.x*e,o.y+=a.y*e,o.z+=a.z*e,r.y<this.floor[n]&&i.y<0&&(i.y>-2?(this.live[n]=0,r.y=this.floor[n]):(r.y=this.floor[n],i.y*=-this.bounce,i.x*=.6,i.z*=.6,a.multiplyScalar(.5))),r.y<-400&&(this.live[n]=0),this.put(n)}t&&this.sync()}};function e3(e,t,n,r,i,a={}){let o=a.z??0,s=a.r??.16,c=a.color??`#5b6172`;if(e.floating){t.cyl(s,s*.6,1.6,c,{at:[r,i-.8,o]}).cone(s*2.6,s*4,c,{at:[r,i-1.6-s*1.5,o],rot:[180,0,0]}).torus(s*3,s*.5,`#6fe3ff`,{at:[r,i-1.5,o],rot:[90,0,0],glow:2.2});return}let l=e.ground(n,r,o),u=i-l;if(!(u<=.1)){if(u<14)t.cyl(s,s*1.25,u+.4,c,{at:[r,i-u/2-.2,o],seg:8});else{let e=s*2.2;for(let n of[-1,1])for(let a of[-1,1])t.box(s*.8,u+.5,s*.8,c,{at:[r+n*e,i-u/2-.25,o+a*e]});let n=Math.min(40,Math.ceil(u/(e*3.4)));for(let a=0;a<n;a++){let l=i-u*a/n,d=i-u*(a+1)/n,f=a%2?1:-1;t.rod([r-e*f,l,o+e],[r+e*f,d,o+e],s*.28,c,{seg:4}).rod([r-e*f,l,o-e],[r+e*f,d,o-e],s*.28,c,{seg:4})}}t.cyl(s*2.6,s*3,.35,r4(c,-.25),{at:[r,l+.1,o],seg:10})}}function t3(e,t,n,r,i,a,o){let s=e.floating?a-o*1.8:e.ground(n,r,i);if(a-s<.6)return;let c=a-s,l=e.ctx.theme,u={snow:`#8c9db0`,candy:`#a9623c`,desert:`#b8683d`,volcano:`#4b3335`,space:`#77749a`,jungle:`#6f6a4e`,horror:`#454a44`}[l]??`#7d7466`,d={snow:`#f4f9ff`,candy:`#ffd9ec`,desert:`#d99a5b`,volcano:`#5a4648`,space:`#a6a4c2`,horror:`#33402f`,wafu:`#8fae5a`}[l]??`#6cb04a`,f=Math.min(10,Math.max(3,Math.round(c/(o*.9))+2)),p=[];for(let t=0;t<f;t++){let n=t/(f-1),s=e.floating?o*(.06+.98*n**.55):o*(1.35-.35*de(n*1.4))*(t===f-1?.98:e.r(.86,1.1));p.push({at:[r+(t<f-1?e.r(-.1,.1)*o:0),a-c*(1-n)-(t?0:.6),i],w:s,h:s*e.r(.9,1.05),c:r4(u,e.r(-.18,.12))})}let m=Q(p,{seg:9,sub:2,up:[0,0,1]});t.raw(m,`solid`).cyl(o*.99,o*.94,.5,d,{at:[r,a-.18,i],seg:9,rot:[0,20,0]})}function n3(e,t,n,r){return de(t>r?e>n?(t-e)/(t-n):(e-r)/(n-r):e<n?(e-t)/(n-t):(r-e)/(r-n))}var r3=(e,t,n)=>de((e-t)/(n-t)),i3=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*Math.min(r,.1))),a3=class{x;w;z;v=0;constructor(e=0,t=12,n=.45){this.x=e,this.w=t,this.z=n}to(e,t){let n=Math.min(t,.033);return this.v+=(this.w*this.w*(e-this.x)-2*this.z*this.w*this.v)*n,this.x+=this.v*n,this.x}};function o3(e,t={}){let n=new Z,r=t.iris??`#ffb400`,i=t.glow;return n.sphere(e,t.white??`#f6f2e4`,{smooth:!i,glow:i?1:void 0,seg:16}),n.raw(s3(e*1.012,.62,e=>new O(r).multiplyScalar((e<.75?1.05-e*.35:.35)*(i??1))),`glow`),t.slit?n.raw(s3(e*1.03,.5,()=>new O(`#080406`)),`glow`,{s:[.3,.98,1]}):n.raw(s3(e*1.03,.34,()=>new O(`#080406`)),`glow`),n.sphere(e*.13,`#ffffff`,{at:[e*.3,e*.38,e*.92],glow:1.4,seg:6}),n.done({shadow:!1})}function s3(e,t,n,r=20){let i=[],a=[],s=[];for(let o=0;o<=6;o++)for(let c=0;c<=r;c++){let l=t*o/6,u=c/r*Math.PI*2;i.push(Math.sin(l)*Math.cos(u)*e,Math.sin(l)*Math.sin(u)*e,Math.cos(l)*e);let d=n(o/6);if(a.push(d.r,d.g,d.b),o&&c<r){let e=(o-1)*(r+1)+c,t=e+r+1;s.push(e,t,e+1,t,t+1,e+1)}}let c=new o;return c.setAttribute(`position`,new st(i,3)),c.setAttribute(`color`,new st(a,3)),c.setIndex(s),c.computeVertexNormals(),c}var c3=new k,l3=new ni,u3=new L,d3=new L,f3=new L;function p3(e,t,n=.7,r=1){let i=e.parent;if(!i)return;i.updateWorldMatrix(!0,!1),u3.copy(t).applyMatrix4(l3.copy(i.matrixWorld).invert()).sub(e.position);let a=u3.length()||1;u3.divideScalar(a);let o=Math.acos(sn(u3.z,-1,1));d3.set(0,0,1),f3.crossVectors(d3,u3),f3.lengthSq()<1e-6||(f3.normalize(),c3.setFromAxisAngle(f3,Math.min(o,n)),r>=1?e.quaternion.copy(c3):e.quaternion.slerp(c3,r))}function m3(e,t,n=`#181818`,r=!1){let i=e.attributes.position,a=e.attributes.normal,o=e.attributes.color,s=new O(n),c=new L;for(let e=0;e<i.count;e++){let n=s.r,l=s.g,u=s.b,d=a.getX(e),f=a.getY(e),p=a.getZ(e),m=r?-1:1;for(let r of t){c.set(r.p.x-i.getX(e),r.p.y-i.getY(e),r.p.z-i.getZ(e));let t=c.length();if(t>r.r)continue;let a=(1-t/r.r)**2*(.25+.75*Math.max(0,m*(c.x*d+c.y*f+c.z*p)/(t||1)))*(1+1.6/(.6+t));n+=r.c.r*a,l+=r.c.g*a,u+=r.c.b*a}o.setXYZ(e,o.getX(e)*n,o.getY(e)*l,o.getZ(e)*u)}return e}var h3=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]];function g3(e,t,n){for(let r of n){let n=new O(r.c).multiplyScalar(r.glow??1);t.raw(s2(e.track,r.s0??e.s0,r.s1??e.s1,r.p,{step:r.step??1.5,closed:r.closed,color:()=>n,flat:r.flat??!0}),r.glow?`glow`:r.b??`metal`)}return t}function _3(e,t,n,r=.3,i=!1,a=!0){return mp(t.map(t=>s2(e.track,t,t+r,n,{step:r,closed:i,inward:a})),!1)}function e6(e,t,n=`#ffd21f`,r=`#17171d`,i=.5){let a=[],s=[],c=new O(n),l=new O(r),u=Math.ceil((e+t)/i)+1;for(let n=-1;n<u;n++){let r=n*i,o=r+i,u=n%2?c:l,d=[[r-t,0],[o-t,0],[o,t],[r,t]];for(let[t,n]of[[1,0],[-1,e]]){let e=[];for(let r=0;r<d.length;r++){let i=d[r],a=d[(r+1)%d.length],o=t*(i[0]-n)>=0,s=t*(a[0]-n)>=0;if(o&&e.push(i),o!==s){let t=(n-i[0])/(a[0]-i[0]);e.push([n,i[1]+(a[1]-i[1])*t])}}if(d=e,!d.length)break}for(let n=1;n+1<d.length;n++)for(let r of[d[0],d[n],d[n+1]])a.push(r[0]-e/2,r[1]-t/2,0),s.push(u.r,u.g,u.b)}let d=new o;return d.setAttribute(`position`,new st(a,3)),d.setAttribute(`color`,new st(s,3)),d.computeVertexNormals(),d}function t6(e,t,n,r={}){let i=[],a=[],s=[],c=[],l=r.n??2,u=r.lean??[0,0,0];for(let r=0;r<l;r++){let o=r/l*Math.PI+.35,d=Math.cos(o)*t/2,f=Math.sin(o)*t/2,p=i.length/3;for(let[t,o]of[[0,0],[1,0],[1,1],[0,1]])i.push(e[0]+d*(t*2-1)+u[0]*o,e[1]+n*o+u[1]*o,e[2]+f*(t*2-1)+u[2]*o),a.push(t*.999+r+Math.floor(Math.abs(e[0]*7+e[2]*13))%50,o),c.push(0,0,1);s.push(p,p+1,p+2,p,p+2,p+3)}let d=new o;return d.setAttribute(`position`,new st(i,3)),d.setAttribute(`normal`,new st(c,3)),d.setAttribute(`uv`,new st(a,2)),d.setIndex(s),d}var n6=e=>mp(e,!1);function $(e,t,n=0){let r=new di(e,t);return r.renderOrder=n,r}function r6(e,t,n={}){let r=n.y??-1.05,i=n.c??`#4a5063`,a=n.z??0;return e.box(t*2+.3,.26,.34,i,{at:[0,r,a]}).rod([-t*.75,r,a],[0,-.5,a],.07,i).rod([t*.75,r,a],[0,-.5,a],.07,i)}function i6(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=Math.round(t*72),i.height=Math.round(n*72);let a=new me(i);a.colorSpace=j,a.anisotropy=8;let o=Array.from(e),s=o.length>7&&t/n<o.length*.8?[o.slice(0,Math.ceil(o.length/2)).join(``),o.slice(Math.ceil(o.length/2)).join(``)]:[e],c=()=>{let e=i.getContext(`2d`);e.fillStyle=r.bg??`#1a1440`,e.fillRect(0,0,i.width,i.height),e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;let t=i.height/s.length,n=t*.8,o=e=>`${e}px 'Dela Gothic One', 'Hiragino Kaku Gothic StdN', 'Hiragino Sans', 'Noto Sans JP', sans-serif`;e.font=o(n);let c=Math.max(...s.map(t=>e.measureText(t).width));n*=Math.min(1,i.width*.92/c),e.font=o(n),s.forEach((a,o)=>{let c=i.height/2+(o-(s.length-1)/2)*Math.min(t,n*1.12)+n*.04;r.edge&&(e.strokeStyle=r.edge,e.lineWidth=n*.16,e.strokeText(a,i.width/2,c)),e.fillStyle=r.fg??`#fff`,e.fillText(a,i.width/2,c)}),a.needsUpdate=!0};c(),document.fonts?.load(`40px 'Dela Gothic One'`,e).then(e=>{e.length&&c()}).catch(()=>{});let l=$(new g(t,n),new en({map:a}));return l.material.color.setScalar(r.glow??1),l}var a6=1/3.6,o6=(e,t,n)=>Array.from({length:Math.max(1,Math.floor((t-e)/n)+1)},(t,r)=>e+r*n),s6=(e,t)=>t.riding&&t.s>e.s0&&t.s-13.75<e.s1;function c6(e,t,n=`#ffe2a0`){g3(e,t,[{p:h3(-2.75,-.62,-1.55,-.54),c:`#8d93a3`},{p:h3(-2.8,-.72,-2.7,-.5),c:`#ffcc22`},{p:h3(-1.6,-.72,-1.5,-.5),c:`#5b6172`},{p:c2(.035,5,-2.75,.5),c:`#ffcc22`,step:1},{p:c2(.028,5,-2.75,.02),c:`#ffcc22`,step:1.5}]),g4(e,new Z(`metal`).box(.06,1.1,.06,`#ffcc22`,{at:[-2.75,0,0]}).box(1.4,.08,.1,`#5b6172`,{at:[-1.8,-.68,0]}).geometry(),dy,2.5),n&&g4(e,new Z().sphere(.09,n,{at:[-2.75,.62,0],glow:2.6,seg:8}).geometry(),gp.glow,2.5)}function l6(e,t,n){let r={value:0},i={value:0},a=n?1.7:1.5,o=new Z(`metal`);g3(e,o,[{p:h3(-1.95,-.6,-1.45,-.46),c:`#39404f`},{p:h3(1.45,-.6,1.95,-.46),c:`#39404f`}]),e.add(o.done()),g4(e,new Z(`metal`).box(.3,.55,.5,`#565e72`,{at:[-1.74,-.2,0]}).box(.3,.55,.5,`#565e72`,{at:[1.74,-.2,0]}).box(.34,.08,.6,t,{at:[-1.74,.1,0]}).box(.34,.08,.6,t,{at:[1.74,.1,0]}).geometry(),dy,a,void 0,{shadow:!0});let s=new Z(`metal`).box(.1,.36,a*.78,`#b87a45`,{at:[1.42,0,0]}).box(.2,.12,.16,`#d5dae6`,{at:[1.54,0,0]}).geometry(),c=dy.clone();c.userData={},c.onBeforeCompile=e=>{e.uniforms.uShift=r,e.uniforms.uHeat=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uShift;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.x-=uShift;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uHeat;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(3.2,.55,.08)*uHeat;`)},c.customProgramCacheKey=()=>`gbrake`,g4(e,s,c,a,(e,t)=>{t.position.y=-.02,e%2&&(t.rotation.z=Math.PI)},{per:2,shadow:!0});let l=n2(t,{mode:`chase`,pitch:5,speed:-1.4,base:.35,gain:2.4});e.add($(n6([-1.9,1.9].map(t=>s2(e.track,e.s0,e.s1,[[t-.05,.02],[t+.05,.16]],{closed:!1,step:1}))),l));let u=new X({n:e.by(50,120,200),shape:`streak`,len:.035,glow:3,grav:-9,follow:!0,init:(t,n)=>{let r=t%2?1:-1;n.p.set(r*1.3,.05,e.r(-1,7)),n.v.set(r*e.r(.6,3.4),e.r(.5,4),e.r(-9,-2)),n.c.set(t%3?`#ffb347`:`#fff1c4`),n.life=e.r(.25,.6),n.delay=e.r(0,9),n.size=.025}}),d=e.at(e.s0);return d.add(u.mesh),u.u.uAmt.value=0,(t,n)=>{let a=n?sn(t.v/14,.15,1):0;r.value=i3(r.value,n?.2:0,14,t.dt),i.value=i3(i.value,a,n?3:.7,t.dt),u.u.uAmt.value=i3(u.u.uAmt.value,a,10,t.dt),u.mesh.visible=u.u.uAmt.value>.02,n&&e.move(d,sn(t.rider+1.5,e.s0,e.s1))}}var u6={chain:e=>{let t={value:0},n=(e.p.v??12)*a6,r=new Z(`metal`);g3(e,r,[{p:h3(-.26,-.12,-.2,0),c:`#3c414e`},{p:h3(.2,-.12,.26,0),c:`#3c414e`}]),c6(e,r),e.add(r.done()),g4(e,new Z(`metal`).torus(.075,.021,`#d7dbe4`,{s:[.8,1.5,1],rot:[90,0,0],at:[0,-.02,0],seg:10,tubeSeg:5}).torus(.075,.021,`#aeb4c2`,{s:[.8,1.5,1],rot:[90,0,90],at:[0,-.02,.2],seg:10,tubeSeg:5}).geometry(),my(dy,t),.4);let i=g4(e,new Z(`metal`).box(.13,.16,.2,`#e3482f`,{at:[0,.05,0]}).box(.1,.1,.12,`#ffcf3a`,{at:[0,.14,-.08],rot:[28,0,0]}).geometry(),dy,3),a=i.count;g4(e,new Z(`metal`).box(.05,.13,.34,`#7b8191`,{at:[.36,-.07,0],rot:[20,0,0]}).geometry(),dy,.5);let o=e.at(e.s1),s=new R;s.position.y=-1.05,o.add(s);let c=new Z(`metal`);for(let e of[-.28,.28]){c.cyl(.78,.78,.09,`#d33a28`,{rot:[0,0,90],at:[e,0,0],seg:20}).cyl(.3,.3,.16,`#ffd45a`,{rot:[0,0,90],at:[e,0,0],seg:8});for(let t=0;t<16;t++){let n=t/16*I;c.box(.08,.16,.13,`#b8bcc8`,{at:[e,Math.cos(n)*.83,Math.sin(n)*.83],rot:[n*180/Math.PI,0,0]})}}s.add(c.done()),o.add(new Z(`metal`).box(1.1,.9,1.5,`#2f6fb5`,{at:[1.75,-1.1,0]}).box(1.2,.1,1.6,`#ffcc22`,{at:[1.75,-.62,0]}).cyl(.28,.28,.7,`#39404f`,{at:[1,-1.1,0],rot:[0,0,90]}).done());let l=new ni,u=new R;u.matrixAutoUpdate=!1,e.on(r=>{t.value=r.time*n%.4,s.rotation.x=-(r.time*n)/.8;let o=r.time*n%3;for(let t=0;t<a;t++){let n=e.s0+t*3+o;e.move(u,Math.min(n,e.s1)),n>e.s1?l.makeScale(0,0,0):l.copy(u.matrix),i.setMatrixAt(t,l)}i.instanceMatrix.needsUpdate=!0,e.cue(r,`grab`,e.s0+1)&&(r.fx.sound(`clank`),r.fx.shake(.25,.35)),e.cue(r,`off`,e.s1)&&r.fx.sound(`clank`,{gain:.6,rate:.8})})},launch:e=>{let t=`#33c8ff`,n=new Z(`metal`),r=`#ffffff`;g3(e,n,[{p:h3(-1.55,-.5,-1.25,-.34),c:`#2b3040`},{p:h3(1.25,-.5,1.55,-.34),c:`#2b3040`},{p:h3(-2.5,-.62,2.5,-.55),c:`#3a4157`}]),e.add(n.done()),g4(e,new Z(`metal`).box(.14,.42,.74,`#c9a45b`,{at:[-1.38,-.12,0]}).box(.14,.42,.74,`#c9a45b`,{at:[1.38,-.12,0]}).box(.2,.1,.8,`#59607a`,{at:[-1.38,.1,0]}).box(.2,.1,.8,`#59607a`,{at:[1.38,.1,0]}).geometry(),dy,1.05);let i=n2(t,{mode:`chase`,pitch:9,speed:1.6,base:.15,gain:2}),a=[-1.72,1.72].map(t=>s2(e.track,e.s0,e.s1,[[t-.09,-.3],[t+.09,-.3]],{closed:!1,step:1}));e.add($(n6(a),i));let o=n2(t,{mode:`chev`,pitch:3,speed:2.4,gain:1.3,base:.4});e.add($(n6([-2.1,2.1].map(t=>s2(e.track,e.s0,e.s1,[[t-.32,-.53],[t+.32,-.53]],{closed:!1,step:1}))),o));let s=[[2.55,-.5],[2.95,1.6],[2.1,3.7],[0,4.25],[-2.1,3.7],[-2.95,1.6],[-2.55,-.5]],c=o6(e.s0+1,e.s1,8),l=n2(t,{mode:`chase`,pitch:24,speed:1.6,base:.35,gain:1.7});e.add($(_3(e,c,s,.34),l)),e.add(new Z(`metal`).raw(_3(e,c.map(e=>e-.1),s.map(([e,t])=>[e*1.05,t*1.04+(t>3?.08:0)]),.54,!1,!1),`metal`).done()).traverse(e=>{let t=e.geometry?.attributes.color;if(t)for(let e=0;e<t.count;e++)t.setXYZ(e,.05,.06,.11)});let u=new X({n:e.by(40,90,140),shape:`streak`,len:.09,glow:1.4,init:(n,i)=>{let a=e.r(e.s0,e.s1),o=e.r(-.5,Math.PI+.5),s=e.r(1.9,2.9);e.pt(a,Math.cos(o)*s,1+Math.sin(o)*s,0,i.p),e.dir(a,0,0,-38,i.v),i.c.set(n%3?t:r),i.life=.45,i.delay=e.r(0,9),i.size=.05}});e.add(u.mesh),u.u.uAmt.value=.25,e.on(n=>{let a=s6(e,n);i.u.uHead.value=l.u.uHead.value=a?n.rider+6:-1e5,u.u.uAmt.value=i3(u.u.uAmt.value,a?1:.2,6,n.dt),e.cue(n,`go`,e.s0,.05)&&(n.fx.sound(`laser`,{gain:.7,rate:.6}),n.fx.sound(`whoosh`),n.fx.flash(t,.35,.3),n.fx.shake(.5,.7)),a&&n.rider>e.s0&&n.fx.shake(.12,.1),e.cue(n,`out`,e.s1)&&(n.fx.sound(`boom`,{gain:.5,rate:1.4}),n.fx.flash(r,.18,.25))})},booster:e=>{let t=`#ff9a1f`,n=n2(t,{mode:`chev`,pitch:2.2,speed:2.2,gain:1.5,base:.6}),r=new Z(`metal`);e.add($(n6([[[-2.75,.5],[-1.3,-.3]],[[1.3,-.3],[2.75,.5]]].map(t=>s2(e.track,e.s0,e.s1,t,{closed:!1,step:.5}))),n)),g3(e,r,[{p:[[-2.85,.52],[-2.85,.4],[-1.3,-.45],[-1.3,-.34]],c:`#2a2f3f`},{p:[[1.3,-.34],[1.3,-.45],[2.85,.4],[2.85,.52]],c:`#2a2f3f`},{p:h3(-2.95,.36,-2.78,.6),c:`#e9edf5`},{p:h3(2.78,.36,2.95,.6),c:`#e9edf5`}]),e.add(r.done());let i=Math.max(2,Math.min(6,Math.round(e.len/3))),a=[],o=[[-2.75,.4,.9],[-2.9,1.7,.45],[-1.9,3.1,-.3],[0,3.75,-1.1],[1.9,3.1,-.3],[2.9,1.7,.45],[2.75,.4,.9]];for(let n=0;n<i;n++){let r=e.at(e.s0+(n+.5)*e.len/i),s=new Z().tube(o,.09,`#ffffff`,{glow:1,seg:30,radial:5}).done().children[0];s.material=new en({color:t}),r.add(s),a.push(s),r.add(new Z(`metal`).tube(o.map(([e,t,n])=>[e*1.06,t*1.03+.05,n+.14]),.12,`#2a2f3f`,{seg:24,radial:5}).done())}let s=new O(t);e.on(n=>{a.forEach((t,r)=>{let a=e.s0+(r+.5)*e.len/i,o=n.riding?e.tta(n,a):9,c=.55+.9*Math.max(0,Math.sin(n.time*9-r*1.3))**4;t.material.color.copy(s).multiplyScalar(1.3*c+5*r3(Math.abs(o),.35,0))}),e.cue(n,`go`,e.s0,.03)&&(n.fx.sound(`whoosh`,{rate:1.3}),n.fx.sound(`laser`,{gain:.4,rate:1.5}),n.fx.flash(t,.4,.25),n.fx.shake(.4,.4))})},rocket:e=>{let t=o6(e.s0+2,e.s1,5),n=new Z(`metal`),r=e.add(e2(t.flatMap(t=>[-1,1].map(n=>({at:e.pt(t,n*2.5,.3,.1),to:e.pt(t,n*3.6,5.2,2.2),w:2.3}))),{speed:1.1,gain:1.15,fade:8.5})),i=new Z(`metal`);for(let e of[-1,1])i.lathe([[.3,-.55],[.34,-.2],[.2,0],[.42,.5],[.36,.5],[.1,.05]],`#8b909f`,{at:[e*2.45,0,-.1],rot:[28,0,-e*12],seg:12}).box(.7,.35,.9,`#c33b2a`,{at:[e*2.4,-.55,0]}).cyl(.36,.3,.05,`#ff7a1a`,{at:[e*2.48,.32,.12],rot:[28,0,0],glow:2});g4(e,i.geometry(),dy,5,void 0,{a:e.s0+2,shadow:!0}),g3(e,n,[{p:h3(-3,-.8,-1.7,-.7),c:`#3d4252`},{p:h3(1.7,-.8,3,-.7),c:`#3d4252`},{p:h3(-1.8,-.82,-1.68,-.5),c:`#ffcc22`},{p:h3(1.68,-.82,1.8,-.5),c:`#ffcc22`}]),e.add(n.done());let a=e.at(e.s0-1.5),o=new Z(`metal`);for(let e of[-3.2,3.2]){for(let[t,n]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])o.box(.1,6.6,.1,`#e23a2c`,{at:[e+t,2.4,n]});for(let t=0;t<6;t++)o.rod([e-.3,-.7+t*1.05,.3],[e+.3,.35+t*1.05,.3],.035,`#f2f2f2`).rod([e+.3,-.7+t*1.05,-.3],[e-.3,.35+t*1.05,-.3],.035,`#f2f2f2`)}o.box(7.1,.9,.5,`#20242f`,{at:[0,5.2,0]}).raw(e6(7.1,.3,`#ffd21f`,`#17171d`,.4),`metal`,{at:[0,4.62,.27]}),r6(o,3.2,{c:`#e23a2c`,y:-.95}),a.add(o.done());let s=[-2.2,-1.1,0,1.1,2.2].map(e=>{let t=$(new ne(.33,18),new en({color:`#400`}));return t.position.set(e,5.25,.27),a.add(t),t.material}),c=new R;c.matrixAutoUpdate=!1,c.visible=!1,e.object.add(c);let l=_y({rep:3,speed:3,gain:1.6,hot:`#bfe4ff`,cool:`#ff5a10`});for(let e of[-.45,.45]){let t=new x(.85,.2,8,12,1,!0);t.rotateX(Math.PI/2),t.translate(e,.6,4.4),c.add($(t,l,9))}let u=new X({n:e.by(12,50,90),shape:`smoke`,loop:!0,sway:.4,alpha:.5,init:(n,r)=>{let i=t[n%t.length]+e.r(-1,1),a=n%2?1:-1;e.pt(i,a*e.r(3,4.2),e.r(0,1),0,r.p),e.dir(i,a*1.2,1.6,1.5,r.v),r.c.set(`#d8cfc8`).multiplyScalar(e.r(.7,1)),r.life=e.r(2,3.4),r.delay=e.r(0,9),r.size=.9,r.grow=2.6,r.spin=e.r(-.4,.4)}});e.add(u.mesh),e.on(t=>{let n=s6(e,t);r.u.uReach.value=t.riding?46:0,r.u.uK.value=t.riding?1.12:.75+.15*Math.sin(t.time*3);let i=t.riding?sn((1.6-e.tta(t))/.28,0,5.99):t.time*1.5%6;s.forEach((e,t)=>e.color.set(t<Math.floor(i)?i>=5?`#37ff7a`:`#ff3520`:`#2a0a08`).multiplyScalar(t<Math.floor(i)?3.4:1)),c.visible=n,n&&(e.move(c,Math.max(0,t.s-fr-.4)),l.u.uK.value=1.2),e.cue(t,`go`,e.s0,.05)&&(t.fx.sound(`fire`),t.fx.sound(`boom`,{rate:.8}),t.fx.flash(`#ff9a3c`,.7,.4),t.fx.shake(1,1)),n&&t.rider>e.s0-2&&(t.fx.shake(.4,.12),t.fx.tint(`#ff6a1a`,.12+.05*Math.sin(t.time*40),.12))})},tire:e=>{let t={value:0},n=(e.p.v??18)*a6,r=new Z(`metal`);g3(e,r,[{p:h3(-2.4,-.62,-1.3,-.5),c:`#4a5063`},{p:h3(1.3,-.62,2.4,-.5),c:`#4a5063`},{p:h3(-2.46,-.66,-2.36,-.4),c:`#ffcc22`},{p:h3(2.36,-.66,2.46,-.4),c:`#ffcc22`}]),e.add(r.done());let i=new Z().torus(.31,.13,`#23252c`,{rot:[90,0,0],seg:18,tubeSeg:8}).cyl(.27,.27,.12,`#f2f4f8`,{seg:16});for(let e=0;e<14;e++){let t=e/14*I;i.box(.07,.24,.06,`#3a3d47`,{at:[Math.cos(t)*.44*.99,0,Math.sin(t)*.44*.99],rot:[0,-t*180/Math.PI,0]})}for(let e=0;e<3;e++){let t=e/3*I;i.box(.22,.15,.1,`#ff4d2e`,{at:[Math.cos(t)*.13,0,Math.sin(t)*.13],rot:[0,-t*180/Math.PI,0]})}i.cyl(.07,.07,.2,`#ffcc22`,{seg:8}),g4(e,i.geometry(),my(dy,t,!0),2,(e,t)=>{let n=e%2?1:-1;t.position.set(n*1.78,.12,0),n>0&&(t.rotation.z=Math.PI)},{per:2,shadow:!0});let a=new Z(`metal`);for(let e of[-1,1])a.cyl(.24,.24,.42,`#2f6fb5`,{at:[e*1.8,-.26,0],seg:12}).box(.5,.14,.5,`#20242f`,{at:[e*1.8,-.46,0]});g4(e,a.geometry(),dy,2),g4(e,new Z().sphere(.07,`#ffb020`,{at:[-2.41,-.3,0],glow:2.4,seg:6}).sphere(.07,`#ffb020`,{at:[2.41,-.3,0],glow:2.4,seg:6}).geometry(),gp.glow,2),e.on(r=>{t.value=r.time*n/.44,e.cue(r,`in`,e.s0)&&r.fx.sound(`clank`,{gain:.4,rate:1.5})})},brake:e=>{let t=l6(e,`#ff3b30`,!0),n=new Z(`metal`),r=e.at(e.s0-.6);for(let e of[-2.6,2.6])n.box(.22,5.2,.22,`#4a5063`,{at:[e,1.5,0]}).raw(e6(.5,2,`#ffffff`,`#e2231a`,.3),`metal`,{at:[e,.7,.14]});n.box(5.6,.95,.3,`#20242f`,{at:[0,4.1,0]}).raw(e6(5.6,.22,`#ffffff`,`#e2231a`,.34),`metal`,{at:[0,3.5,.17]}),r6(n,2.6),r.add(n.done());let i=[-1.8,-.9,0,.9,1.8].map(e=>{let t=$(new ne(.3,18),new en);return t.position.set(e,4.15,.17),r.add(t),t.material}),a=new X({n:e.by(20,46,70),shape:`smoke`,loop:!1,drag:2.2,alpha:.55,init:(t,n)=>{let r=t%2?1:-1,i=e.s0+e.r(1,Math.min(12,e.len));e.pt(i,r*1.8,-.1,0,n.p),e.dir(i,r*e.r(3,7),e.r(.5,3),e.r(-6,0),n.v),n.life=e.r(.8,1.6),n.delay=e.r(0,.5),n.size=.4,n.grow=4.5,n.spin=e.r(-1,1)}});e.add(a.mesh),e.on(n=>{let r=s6(e,n)&&n.v>(e.p.v??30)*a6+.4;t(n,r);let o=n.riding&&n.rider<e.s1&&e.tta(n)<1.6;i.forEach((e,t)=>e.color.set(`#ff2a18`).multiplyScalar(o?Math.floor(n.time*9)%2?4:1.2:.35+(Math.floor(n.time*3)%5===t?2:0))),e.cue(n,`bite`,e.s0,.02)&&(n.fx.sound(`steam`),n.fx.sound(`spark`,{gain:.6}),n.fx.shake(.45,.6),a.fire()),r&&n.rider>e.s0&&n.fx.shake(.15,.1)}),e.onReset(()=>a.clear())},trim:e=>{let t=l6(e,`#ffc21f`,!1);e.on(n=>{t(n,s6(e,n)&&n.v>2),e.cue(n,`bite`,e.s0,.02)&&(n.fx.sound(`spark`,{gain:.5,rate:.9}),n.fx.shake(.25,.3))})},hold:e=>{let t=e.p.sec??3,n=new Z(`metal`),r=e.at(e.s0+2.2),i=e.at(e.s0-.6);for(let e of[-2.9,2.9])n.box(.26,6.4,.26,`#4a5063`,{at:[e,2.2,0]}).raw(e6(.55,3,`#ffd21f`,`#17171d`,.32),`metal`,{at:[e,1.1,.15]});n.box(6.3,.34,.34,`#4a5063`,{at:[0,5.35,0]}).box(3.3,1.15,.5,`#14161f`,{at:[0,4.35,.05]}).box(3.44,1.29,.36,`#ffcc22`,{at:[0,4.35,0]});for(let e of[-1,0,1])n.cyl(.46,.46,.34,`#14161f`,{at:[e,4.35,.42],rot:[90,0,0],open:!0,seg:16});r6(n,2.9,{y:-.95}),r6(n,3.2,{y:-.75,z:2.8}),r.add(n.done());let a=[-1,0,1].map(e=>{let t=$(new ne(.41,22),new en);return t.position.set(e,4.35,.32),r.add(t),t.material}),o=[-1,1].map(e=>{let t=new Z(`metal`).box(1,.24,1.7,`#ff7a1a`,{at:[e*1.75,.05,0]}).box(.2,.66,1.5,`#d5dae6`,{at:[e*1.27,.05,0]}).cyl(.13,.13,1.2,`#c4cad8`,{at:[e*2.5,.05,0],rot:[0,0,90]}).box(.7,.9,1.3,`#4a5063`,{at:[e*2.95,-.2,0]}).done();return i.add(t),t}),s=[`#ff2a18`,`#ffc21f`,`#2bff74`],c=new a3(0,22,.35),l=0,u=0;e.on(n=>{n.riding&&Math.abs(n.s-e.s0)<2&&n.v<.8&&n.s<e.s0+.7&&(l+=n.dt);let r=n.riding?l<=0||l<t*.6?0:l<t-.35?1:2:Math.floor(n.time*.8)%3,i=r===2;a.forEach((e,t)=>e.color.set(s[t]).multiplyScalar(t===r?r===1&&n.riding?Math.floor(n.time*8)%2?3.6:.6:3.4:.1));let d=c.to(n.riding&&l>0&&!i?1:0,n.dt);o[0].position.x=-.55+.55*d,o[1].position.x=.55-.55*d,l>0&&u===0&&(u=1,n.fx.sound(`clank`),n.fx.shake(.3,.25)),l>u*.85&&!i&&(u++,n.fx.sound(`heartbeat`,{rate:1+l/t/2})),i&&n.riding&&u<1e3&&(u=1e3,n.fx.sound(`clank`,{rate:1.3}),n.fx.sound(`bell`))}),e.onReset(()=>{l=u=0})},slowmo:e=>{let t=`#8fd8ff`,n=(n,r)=>{let i=e.at(n),a=new Z(`metal`).torus(r,.17,`#e9d6a0`,{at:[0,1,0],seg:48,tubeSeg:8}).torus(r-.42,.05,`#b98f45`,{at:[0,1,0],seg:48});for(let e=0;e<60;e++){let n=e/60*I,i=e%5==0;a.box(i?.13:.05,i?.62:.26,i?.12:.05,i?`#ffffff`:t,{at:[Math.sin(n)*(r-(i?.42:.24)),1+Math.cos(n)*(r-(i?.42:.24)),.05],rot:[0,0,-n*180/Math.PI],glow:i?2.4:1.6})}return i.add(a.done()),[r-.7,r-1.05].map((e,t)=>{let n=new R;return n.position.set(0,1,.12),n.add(new Z().box(t?.16:.09,.6,.05,`#ffffff`,{at:[0,e-.3,0],glow:2.6}).cone(t?.22:.16,.5,`#ffffff`,{at:[0,e+.2,0],glow:2.6,seg:4}).done()),i.add(n),n})},r=n(e.s0,4),i=n(e.s1,3.4),a=m4(e,new Z().ball(.16,`#cfefff`,{detail:0,s:[.6,1.5,.6]}).geometry(),new ii({vertexColors:!0,roughness:.1,metalness:.1,emissive:`#3aa7e0`,emissiveIntensity:.55,flatShading:!0}),e.by(50,110,170),(t,n)=>{let r=e.r(0,1),i=e.r(-.6,Math.PI+.6),a=e.r(1.9,5);e.pt(e.s0+r*e.len,Math.cos(i)*a,1+Math.sin(i)*a,0,n.position),n.rotation.set(e.r(0,6),e.r(0,6),e.r(0,6)),n.scale.setScalar(e.r(.4,1.5))}),o=new X({n:e.by(60,140,220),sway:.25,glow:2,init:(n,r)=>{let i=e.r(0,I),a=e.r(1.4,5);e.pt(e.s0+e.r(0,1)*e.len,Math.cos(i)*a,1+Math.sin(i)*a,0,r.p),r.c.set(t),r.life=5,r.delay=e.r(0,9),r.size=e.r(.04,.13)}});e.add(o.mesh);let s=0;e.on(n=>{let o=n.riding?e.inside(n,3):0;s+=n.dt*(1-.96*o)*1.6;for(let e of[r,i])e[0].rotation.z=-s*1.5,e[1].rotation.z=-s*.16-.9;a.position.y=Math.sin(n.time*.5)*.06,e.cue(n,`in`)&&(n.fx.sound(`warp`,{rate:.5,gain:.7}),n.fx.flash(t,.4,.5),n.fx.tint(`#5fb4ff`,.25,1.2)),o>.1&&n.fx.tint(`#5fb4ff`,.08,.2),e.cue(n,`out`,e.s1)&&(n.fx.sound(`whoosh`,{rate:1.4}),n.fx.flash(`#ffffff`,.3,.25))})},lowgrav:e=>{let t=`#a86bff`,n=Y({u:{uCol:{value:new O(t)},uA:{value:e.s0},uB:{value:e.s1}},add:!0,side:2,frag:`vec3 V=normalize(cameraPosition-vW); float e=pow(1.-abs(dot(V,normalize(vN))),2.); float x=vUv.x*6.283;
      float w=sin(vUv.y*.9+sin(x*2.+uTime*.7)*1.2-uTime*1.3); float l=smoothstep(.86,1.,w); float n=fbm(vec2(x*2.,vUv.y*.25-uTime*.25));
      col=mix(uCol,vec3(.3,.7,1.),n)*(l*.55+n*n*.35+e*.25)*smoothstep(uA,uA+5.,vUv.y)*smoothstep(uB,uB-5.,vUv.y);`});e.add($(s2(e.track,e.s0,e.s1,c2(4.6,28,0,1),{step:1.5}),n,6));let r=new Z;r.ball(.5,`#8a7fb0`,{detail:1,s:[1,.8,1.15]});let i=[r.geometry(),new Z().box(.7,.7,.7,`#b9793f`).box(.74,.1,.74,`#7d4f28`,{at:[0,.22,0]}).box(.74,.1,.74,`#7d4f28`,{at:[0,-.22,0]}).geometry(),new Z(`metal`).torus(.35,.1,`#dfe4f2`,{seg:14}).geometry()],a=e.by(10,18,26),o=new _n,s=i.map(t=>{let n=Array.from({length:a},()=>{let t=e.r(-.4,Math.PI+.4),n=e.r(2.5,7);return{p:e.pt(e.s0+e.r(0,1)*e.len,Math.cos(t)*n,1+Math.sin(t)*n),w:new L(e.r(-.6,.6),e.r(-.6,.6),e.r(-.6,.6)),k:e.r(.4,1.25),ph:e.r(0,6)}});return{a:n,m:m4(e,t,gp.solid,a,(e,t)=>{t.position.copy(n[e].p),t.scale.setScalar(n[e].k)})}}),c=new X({n:e.by(40,90,140),sway:.9,glow:1.7,init:(t,n)=>{let r=e.r(0,I),i=e.r(1.6,6),a=e.s0+e.r(0,1)*e.len;e.pt(a,Math.cos(r)*i,1+Math.sin(r)*i-1.5,0,n.p),n.v.set(0,e.r(.3,.9),0),n.c.set([`#c69bff`,`#7fd8ff`,`#ff9bea`][t%3]),n.life=e.r(4,7),n.delay=e.r(0,20),n.size=t%6?e.r(.05,.14):e.r(.3,.55)}});e.add(c.mesh);let l=new Z(`metal`).torus(4.75,.24,`#3a3357`,{at:[0,1,0],seg:40,tubeSeg:8}).torus(4.5,.07,t,{at:[0,1,0],seg:40,glow:3});for(let e=0;e<6;e++){let t=e/6*I;l.box(.9,.5,.7,`#5c5490`,{at:[Math.cos(t)*4.8,1+Math.sin(t)*4.8,0],rot:[0,0,t*180/Math.PI]})}let u=l.done();for(let t of[e.s0,e.s1])e.at(t).add(t===e.s0?u:u.clone());e.on(n=>{for(let{a:e,m:t}of s)e.forEach((e,r)=>{o.position.copy(e.p),o.position.y+=Math.sin(n.time*.6+e.ph)*.45,o.rotation.set(e.w.x*n.time+e.ph,e.w.y*n.time,e.w.z*n.time),o.scale.setScalar(e.k),o.updateMatrix(),t.setMatrixAt(r,o.matrix)}),t.instanceMatrix.needsUpdate=!0;e.cue(n,`in`)&&(n.fx.sound(`ufo`,{rate:.7,gain:.6}),n.fx.flash(t,.35,.5)),n.riding&&n.rider>e.s0&&n.rider<e.s1&&n.fx.tint(t,.1,.2)})},fan:e=>{let t=e.s0+1,n=e.side*7.4,r=e.at(t,`up`),i=Math.max(e.ground(t,n),-9),a=new R;a.position.set(n,1.2,0),a.rotation.y=-e.side*.42+Math.PI,r.add(a);let o=new Z(`metal`).torus(4.6,.34,`#f2f4f8`,{seg:40,tubeSeg:8}).torus(4.6,.2,`#2f8fe8`,{at:[0,0,.4],seg:40}).torus(4.6,.2,`#2f8fe8`,{at:[0,0,-.4],seg:40}).cyl(.9,1.15,1.7,`#2f8fe8`,{rot:[90,0,0],at:[0,0,-.9],seg:18}).cyl(.8,.8,.2,`#ffd21f`,{rot:[90,0,0],at:[0,0,.62],seg:18});for(let e=0;e<18;e++){let t=e/18*I;o.rod([Math.cos(t)*.8,Math.sin(t)*.8,.62],[Math.cos(t)*4.6,Math.sin(t)*4.6,.42],.04,`#dfe5f2`)}for(let e of[1.7,2.7,3.7])o.torus(e,.045,`#dfe5f2`,{at:[0,0,.6-e*.045],seg:32,tubeSeg:5});a.add(o.done());let s=new R,c=new Z(`metal`);for(let e=0;e<5;e++){let t=e/5*360;c.put(new Z(`metal`).extrude([[-.35,.6],[.45,.6],[1.25,2.4],[1.1,4],[.2,4.25],[-.6,3.6],[-.5,2]],.1,e?`#ffb02e`:`#ff5a3c`,{bevel:.03,rot:[0,28,0]}),{rot:[0,0,t]})}s.add(c.done()),a.add(s);let l=new Z(`metal`);l.box(.7,1.2-i-4.6+1.6,1,`#39404f`,{at:[n,(i+1.2-4.6+1)/2,0]}).box(4.4,.5,3.2,`#2a2f3f`,{at:[n,i+.2,0]}),(i<=-9||e.floating)&&e3(e,l,t,n,i,{r:.4}),r.add(l.done());let u=new X({n:e.by(60,140,220),shape:`streak`,len:.16,glow:.9,alpha:.55,init:(t,n)=>{let r=e.r(0,1),i=e.r(0,I),a=e.r(1.5,4.5);e.pt(e.s0+r*e.len,Math.cos(i)*a,1.4+Math.sin(i)*a*.7,0,n.p),e.dir(e.s0+r*e.len,e.r(-1,1),e.r(-.5,1.5),-26,n.v),n.c.set(`#eaf6ff`),n.life=e.r(.5,1),n.delay=e.r(0,9),n.size=.035}});e.add(u.mesh);let d=hy(),f=[],p=new Z(`metal`),m=new R,h=[`#ff3b30`,`#ffd21f`,`#2fd36b`,`#2f6bff`,`#ff5fb0`];o6(e.s0+4,e.s1,6).forEach((t,n)=>{for(let r of[-1,1]){let i=new g(.34,2.8,1,8);i.rotateX(-Math.PI/2),i.translate(r*2.3,2.5,-1.4);let a=new O(h[(n+(r>0?2:0))%5]),o=new Float32Array(i.attributes.position.count*3);for(let e=0;e<o.length;e+=3)a.toArray(o,e);i.setAttribute(`color`,new ue(o,3)),e.move(m,t),f.push(i.applyMatrix4(m.matrix)),p.raw(new Z(`metal`).cyl(.05,.05,3.2,`#f2f4f8`,{at:[r*2.3,1.05,0]}).geometry().applyMatrix4(m.matrix),`metal`)}}),f.length&&(e.add($(n6(f),d)),e.add(p.done()));let _=9;e.on(t=>{_=i3(_,s6(e,t)?26:9,2,t.dt),s.rotation.z-=_*t.dt,e.cue(t,`in`,e.s0,.3)&&(t.fx.sound(`wind`),t.fx.shake(.15,.8))})}};function d6(e,t,n,r=0,i=1){e.box(1.7*i,1.7*i,.1,`#17171d`,{at:[t,n,r],rot:[0,0,45]}).box(1.5*i,1.5*i,.12,`#ffd21f`,{at:[t,n,r+.02],rot:[0,0,45],glow:1}).extrude([[-.12,.62],[.12,.62],[.07,-.12],[-.07,-.12]],.05,`#17171d`,{at:[t,n,r+.1],s:i}).box(.17*i,.17*i,.05,`#17171d`,{at:[t,n-.36*i,r+.1]})}var f6={steel:-.86,truss:-.98,wood:-.62,neon:-.78,glass:-.82,bone:-.95,candy:-1,rainbow:-.42},p6={gap:e=>{let t=e.ctx.c.course.style,n=1.05,r=f6[t.track]??-.86,i=Math.max(1,Math.round(e.len/9)),a=e.len/i,o=a/2*Math.sin(n),s=2.3+o,c=s+o+.9,l=new R,u=new ni,d=new Z(`metal`),f=Math.max(0,e.s0-1.2),p=Math.min(e.track.length,e.s1+1.2);g3(e,d,[{p:h3(-.2,c,.2,c+.4),c:`#3a4052`,step:1.5}]),e.add(d.done());for(let t of[f,p]){let n=new Z(`metal`);for(let e of[-3.1,3.1])n.box(.3,c+1.6,.3,`#3a4052`,{at:[e,(c-.7)/2,0]}).raw(e6(.34,2.4,`#ffd21f`,`#17171d`,.34),`metal`,{at:[e,1.1,.16]});n.box(6.5,.42,.42,`#3a4052`,{at:[0,c+.2,0]}).raw(e6(6.5,.42,`#ffd21f`,`#17171d`,.5),`metal`,{at:[0,c+.2,.22]}),r6(n,3.1,{c:`#3a4052`,y:r-.25}),e.at(t).add(n.done())}let m=e.at(Math.max(0,e.s0-9)),h=new Z(`metal`);for(let e of[-2.9,2.9])h.box(.16,3.4,.16,`#4a5063`,{at:[e,.7,0]}),d6(h,e,3,.05);r6(h,2.9),m.add(h.done());let _=new en,v=o6(e.s0,e.s1,Math.max(1.5,e.len/14));m4(e,new Z().sphere(.13,`#ffffff`,{glow:1,seg:8}).geometry(),_,v.length*2+10,(t,n)=>{let i=t-v.length*2;return e.move(l,i<0?v[t>>1]:f),i<0?n.position.set(t%2?2.05:-2.05,r-.1,0):n.position.set((i-4.5)*.62,c-.16,.2),i>=0&&n.scale.setScalar(1.5),l.matrix});let y=new Z(`metal`);g3(e,y,[-2.05,2.05].map(e=>({p:h3(e-.05,r-.28,e+.05,r-.18),c:`#2b2f3a`,step:1.5}))),e.add(y.done());let b=Array.from({length:i},(i,o)=>{let d=e.s0+o*a,f=d+a-.04,p=(d+f)/2,m=e.at(p),h=new R,g=new Z(`metal`);m.add(h),u.copy(m.matrix).invert();let _=(t,n,r=d,i=f)=>g.raw(s2(e.track,r,i,t,{step:1,color:n}).applyMatrix4(u),`metal`);for(let e of[-.55,.55])_(c2(.085,7,e,-.075),t.rail),_(c2(.13,6,e,-.075),`#ffd21f`,d,d+.35),_(c2(.13,6,e,-.075),`#ffd21f`,f-.35,f);_(c2(.17,7,0,r),t.spine);for(let n of o6(d+.5,f,1))e.move(l,n),g.raw(new Z(`metal`).box(1.25,.09,.16,t.support,{at:[0,-.2,0]}).rod([-.5,-.2,0],[0,r,0],.05,t.support).rod([.5,-.2,0],[0,r,0],.05,t.support).geometry().clone().applyMatrix4(l.matrix).applyMatrix4(u),`metal`);let v=g.done();h.add(v);let y=new Z(`metal`);for(let e of[-.55,.55])for(let t of[-a*.32,a*.32])y.rod([e,0,t],[e*.3,(c-s)*Math.cos(n)-t*.1,-(c-s)*Math.sin(n)+t*.6],.03,`#15171d`);let b=y.done();return h.add(b),{a:d,hub:h,cable:b,age:-1,hit:!1,P:e.pt(d+.3,0,0),tilt:new L(0,e.r(-.06,.06),e.r(.05,.12)*(o%2?1:-1)),ph:e.r(0,6)}}),x=new X({n:e.by(26,70,120),shape:`streak`,len:.045,loop:!1,grav:-12,glow:4,follow:!0,init:(t,n)=>{let r=t%2?.6:-.6;n.p.set(r,0,0),n.v.set(r*e.r(1,11),e.r(.5,6),e.r(-7,5)),n.c.set(t%3?`#ffb347`:`#fff1c4`),n.life=e.r(.3,.75),n.size=.035}}),S=e.at(e.s0);S.add(x.mesh);let C=Y({add:!0,side:2,u:{uK:{value:0}},frag:`float d=abs(length(vUv*2.-1.)-.8); col=vec3(1.,.62,.25)*smoothstep(.2,0.,d)*uK*2.;`}),w=$(new g(2,2).rotateX(-Math.PI/2),C,8);w.visible=!1,S.add(w);let T=9,E=(e,t,n,r)=>{let i=b[e],a=Math.sin(n*1.6+i.ph)*.03*t;i.hub.position.y=r,i.hub.rotation.set(-1.05*t+a,i.tilt.y*t,i.tilt.z*t+a)};e.on(t=>{let r=0,o=Math.max(4,Math.abs(t.v)),c=Math.floor(t.time*(e.near(t,70)?9:2.5))%2?3.4:.7;for(let c=0;c<i;c++){let i=b[c];if(!t.riding){i.cable.visible=!0,E(c,1,t.time,s);continue}let l=(i.a-t.s)/o;if(i.age<0&&l<1&&(i.age=0,i.cable.visible=!1,l>-1&&(t.fx.sound(`spark`,{at:i.P,gain:.7}),t.fx.sound(`whoosh`,{rate:.7,gain:.5}))),i.age<0){E(c,1,t.time,s);continue}i.age=Math.max(i.age+t.dt,i.age<.64?1-l:0);let u=i.age/.64,d=i.age-.64;if(u<1){let e=1-u*u*u;E(c,e,0,Math.max(s*(1-(u/.62)**2),a/2*Math.sin(n*e)))}else E(c,0,0,.26*Math.exp(-d*11)*Math.abs(Math.sin(d*17))),r++;if(u>=1&&!i.hit){if(i.hit=!0,l<-1)continue;T=0,e.move(S,i.a+.2),x.fire(),t.fx.sound(`hammer`,{at:i.P,rate:.85,gain:1.2}),t.fx.sound(`clank`,{at:i.P,rate:.6}),c===0&&(t.fx.sound(`boom`,{rate:1.25,gain:.7}),t.fx.flash(`#ffd9a0`,.1,.12)),t.fx.shake(c?.55:1,.4),t.fx.burst(i.P,{count:34,colors:[`#ffd27a`,`#ff9a3c`,`#fff1c4`],speed:9,up:4,size:.07,life:.6,glow:4})}}T+=t.dt,w.visible=T<.35,C.uniforms.uK.value=Math.max(0,1-T/.35),w.scale.setScalar(.8+T*16),r===i?_.color.set(3669882).multiplyScalar(2.6):_.color.set(0xff2a18).multiplyScalar(c),e.cue(t,`creak`,e.s0,2.4)&&t.fx.sound(`creak`),e.cue(t,`horn`,e.s0,1.7)&&t.fx.sound(`horn`,{gain:.35,rate:1.3}),e.cue(t,`over`,e.s0)&&(t.fx.sound(`clank`,{gain:.6}),t.fx.shake(.3,.3))}),e.onReset(()=>{T=9,x.clear(),w.visible=!1;for(let e of b)e.age=-1,e.hit=!1,e.cable.visible=!0;b.forEach((e,t)=>E(t,1,0,s))})},glass:e=>{let t=Y({blend:!0,side:2,depthWrite:!1,frag:`vec3 V=normalize(cameraPosition-vW); float e=pow(1.-abs(dot(V,normalize(vN))),2.5); float x=abs(vUv.x-.5)*2.; float s=abs(fract(vUv.y/4.)-.5)*2.;
    float frame=max(smoothstep(.955,.985,x),smoothstep(.985,.995,s)); float gl=smoothstep(.93,1.,sin((vUv.y*.35+vUv.x*1.3)*3.+uTime*.8)*.5+.5);
    col=mix(vec3(.62,.9,1.),vec3(1.),gl*.8)*(1.+frame*1.2); a=.07+e*.3+frame*.6+gl*.14;`});e.add($(s2(e.track,e.s0,e.s1,[[-1.75,-.95],[1.75,-.95]],{closed:!1,step:1}),t,4));let n=n2(`#9fe8ff`,{mode:`chase`,pitch:14,speed:.7,base:.5,gain:1.7});e.add($(n6([-1.78,1.78].map(t=>s2(e.track,e.s0,e.s1,c2(.045,5,t,-.95),{step:1}))),n));let r=new X({n:e.by(16,36,60),shape:`star`,glow:2.4,fin:.5,fout:.5,init:(t,n)=>{e.pt(e.s0+e.r(0,1)*e.len,e.r(0,1)<.5?e.r(-1.8,-.5):e.r(.5,1.8),e.r(-.95,.05),0,n.p),n.c.set(`#e6fbff`),n.life=e.r(.7,1.6),n.delay=e.r(0,9),n.size=e.r(.15,.5),n.grow=.6}});e.add(r.mesh);for(let t of[e.s0,e.s1]){let n=e.at(t),r=new Z(`metal`).box(4,.3,.3,`#dff2fb`,{at:[0,-1.1,0]});for(let e of[-1.95,1.95])r.box(.14,1.2,.14,`#dff2fb`,{at:[e,-.5,0]}).ball(.2,`#9fe8ff`,{at:[e,.24,0],glow:1.8,detail:0});n.add(r.done())}e.on(t=>{n.u.uHead.value=s6(e,t)?t.rider+5:-1e5,e.cue(t,`in`,e.s0)&&t.fx.sound(`chime`,{rate:.8})})},collapse:e=>{let t=[`#8a5f3a`,`#7a5231`,`#9b6d43`,`#6d4a2c`],n=new Z().box(4.6,.13,.56,`#ffffff`).geometry(),r=new Z().box(.16,1.35,.16,`#7a5231`,{at:[0,.5,0]}).box(.12,.12,2.9,`#9b6d43`,{at:[0,.95,-1.4]}).box(.1,.1,2.9,`#8a5f3a`,{at:[0,.45,-1.4]}).geometry(),i=new Z().box(1.5,.9,2.1,`#8f8a80`).box(1.6,.18,2.2,`#a8a296`,{at:[0,.52,0]}).geometry(),a=new _n,o=new R,s=[],c=new O,l=(n,r,i,l,u,d=!1)=>{let f=r.length*i,p=new _4(f,n,gp.solid,-9.8,.2),m={d:p,s:[],lead:[],rest:[],k:i};for(let n=0;n<f;n++){let s=r[Math.floor(n/i)];e.move(o,s),a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),u(n),a.updateMatrix(),m.s.push(s),m.lead.push(e.r(...l)),m.rest.push(new ni().multiplyMatrices(o.matrix,a.matrix)),p.set(n,m.rest[n]),p.floor[n]=e.floating?-1e6:o.matrix.elements[13]+e.ground(s,0)+.15,d&&p.mesh.setColorAt(n,c.set(t[Math.floor(e.rnd()*4)]))}return e.add(p.mesh),s.push(m),m};l(n,o6(e.s0,e.s1,.66),1,[-5,7],()=>{a.position.set(e.r(-.12,.12),-.86,0),a.rotation.y=e.r(-.05,.05)},!0),l(r,o6(e.s0+.4,e.s1-2.6,2.9),2,[4,20],e=>{a.position.set(e%2?2.15:-2.15,-.7,0)}),l(i,o6(e.s0+1,e.s1-1,5.8),4,[2,16],t=>{let n=t%4;a.position.set(n<2?n?2.1:-2.1:n===2?-.9:.9,n<2?-1.5:-2.5,n<2?0:.4),a.rotation.y=e.r(-.12,.12),a.scale.set(n<2?1:1.2,1,1)});for(let t of[e.s0-.6,e.s1+.6]){let n=e.at(t),r=new Z;for(let t of[-2.6,2.6]){for(let n=0;n<6;n++)r.box(1.05+e.r(-.1,.1),.95,1.2+e.r(-.1,.1),r4(`#8f8a80`,e.r(-.15,.1)),{at:[t+e.r(-.05,.05),-2+n*.95,0],rot:[0,e.r(-6,6),0]});r.box(1.4,.3,1.5,`#a8a296`,{at:[t,3.4,0]}).cone(.75,1,`#7a5231`,{at:[t,4.05,0],seg:4,rot:[0,45,0]})}n.add(r.done())}let u=Array.from({length:e.by(2,4)},()=>{let t=new X({n:e.by(12,24),shape:`smoke`,loop:!1,drag:1.6,alpha:.6,follow:!0,init:(t,n)=>{let r=t%2?1:-1;n.p.set(e.r(-2,2),e.r(-.8,.4),e.r(-2,2)),n.v.set(r*e.r(1,4),e.r(-1,4),e.r(-2,2)),n.c.set(`#b7a58c`).multiplyScalar(e.r(.75,1)),n.life=e.r(1,2),n.delay=e.r(0,.2),n.size=.6,n.grow=3.6,n.spin=e.r(-1,1)}});return e.add(t.mesh),t}),d=0,f=new L;e.on(t=>{if(t.riding)for(let n of s)for(let r=0;r<n.s.length;r++)n.d.live[r]||n.d.w[r].x||t.rider<n.s[r]-n.lead[r]||t.rider>n.s[r]+90||(n.d.live[r]=1,a.position.setFromMatrixPosition(n.rest[r]),e.dir(n.s[r],n.k>1?(r%2?1:-1)*e.r(.6,2.6):e.r(-.6,.6),n.k===2?e.r(0,2.5):-.3,0,n.d.vel[r]),n.d.w[r].set(e.r(.3,1.2),e.r(-.6,.6),n.k===2?(r%2?-1:1)*e.r(.8,2.6):e.r(-.9,.9)));for(let e of s)e.d.step(t.dt);let n=s6(e,t)&&t.rider<e.s1;if(e.cue(t,`crack`,e.s0,.9)&&(t.fx.sound(`creak`),t.fx.shake(.25,.6)),n){t.fx.shake(.3,.12);let n=Math.floor((t.rider-e.s0)/9);if(n>=d){d=n+1;let r=u[n%u.length];e.pt(Math.min(e.s1,t.rider+13),e.r(-1,1),-.8,0,f),r.u.uMove.value.copy(f),r.fire(),t.fx.sound(`crash`,{at:f,gain:.8,rate:e.r(.8,1.2)}),t.fx.burst(f,{count:14,colors:[`#8a5f3a`,`#6d4a2c`,`#a8a296`],speed:5,up:4,size:.12,life:1.2})}}}),e.onReset(()=>{d=0;for(let e of s)e.d.live.fill(0),e.rest.forEach((t,n)=>{e.d.w[n].set(0,0,0),e.d.set(n,t)}),e.d.sync();u.forEach(e=>e.clear())})},sparks:e=>{let t=e.p.color??1,n=t===9,r=n2(t4(t===9?1:t),{mode:`chase`,pitch:7,speed:2,base:.55,gain:1.8,rainbow:n?.05:0});e.add($(n6([-.86,.86].map(t=>s2(e.track,e.s0,e.s1,c2(.05,5,t,.02),{step:1}))),r));let i=new Z(`metal`);g3(e,i,[{p:h3(-1.05,-.16,-.72,-.06),c:`#3a3f4e`},{p:h3(.72,-.16,1.05,-.06),c:`#3a3f4e`}]),e.add(i.done());let a=new O,o=new X({n:e.by(120,260,420),shape:`streak`,len:.045,glow:2.6,grav:-11,follow:!0,init:(n,r)=>{let i=n%2?1:-1;r.p.set(i*e.r(.8,.95),.05,e.r(-4,3)),r.v.set(i*e.r(1.5,7),e.r(1.5,7.5),e.r(1,12)),r.c.copy(e4(t,e.rnd(),a)).lerp(new O(`#fff4d8`),e.r(0,.6)),r.life=e.r(.3,.85),r.delay=e.r(0,9),r.size=e.r(.018,.04)}}),s=e.at(e.s0);s.add(o.mesh);let c=0;e.on(t=>{let n=s6(e,t);r.u.uHead.value=n?t.rider+4:-1e5,c=i3(c,n?1:t.riding?0:.35,9,t.dt),o.u.uAmt.value=c,o.mesh.visible=c>.01,n?e.move(s,sn(t.s+2.5,e.s0,e.s1)):t.riding||e.move(s,e.s0+e.len*(.5+.4*Math.sin(t.time*.7))),e.cue(t,`in`)&&(t.fx.sound(`spark`),t.fx.shake(.3,.4)),n&&t.rider>e.s0&&(t.fx.shake(.1,.1),Math.floor(t.time*2.5)!==Math.floor((t.time-t.dt)*2.5)&&t.fx.sound(`spark`,{gain:.5,rate:.8+.4*Math.random()}))})},bridge:e=>{let t=Math.max(1,Math.round(e.len/32)),n=e.len/t,r=new Z,i=new Z,a=(t,n,r)=>{let i=e.pt(t,n,r);return[i.x,i.y,i.z]};g4(e,new Z().box(3.7,.12,.42,`#ffffff`).geometry(),gy(gp.solid,.05),.62,(t,n)=>{n.position.set(e.r(-.12,.12),-.8+e.r(-.03,.03),0),n.rotation.set(0,e.r(-.05,.05),e.r(-.025,.025))},{shadow:!0,color:(t,n)=>n.set([`#a8794c`,`#8f6440`,`#b98a5a`,`#7e5736`][Math.floor(e.rnd()*4)])});let s=e=>.75+3.6*(2*e-1)**2,c=[],l=[`#ff3b30`,`#ffd21f`,`#2fd36b`,`#25a7ea`,`#ffffff`],u=e.by(4,2.6);for(let r=0;r<t;r++)for(let t of[-1,1]){let d=e.s0+r*n,f=[],p=Math.max(6,Math.round(n/u));for(let e=0;e<=p;e++)f.push(a(d+n*e/p,t*(1.95+.35*(e/p*2-1)**2),s(e/p)));i.tube(f,.055,`#d9c39a`,{seg:p*2,radial:5}),i.tube(f.map((e,r)=>a(d+n*r/p,t*1.9,.1)),.035,`#c9b086`,{seg:p,radial:4});for(let e=1;e<p;e++){let r=d+n*e/p;i.rod(f[e],a(r,t*1.86,-.8),.024,`#bfa679`,{seg:4})}for(let r=0;r<p*2;r++){let i=(r+.2)/(p*2),a=(r+.75)/(p*2),u=e=>t*(1.95+.35*(2*e-1)**2),f=e.pt(d+n*i,u(i),s(i)-.04),m=e.pt(d+n*a,u(a),s(a)-.04),h=e.pt(d+n*(i+a)*.5,u(i)+t*.05,s((i+a)/2)-.75),g=new o().setFromPoints([f,m,h]),_=new O(l[r%5]);g.setAttribute(`uv`,new st([0,0,0,0,0,1],2)),g.setAttribute(`normal`,new st([0,1,0,0,1,0,0,1,0],3)),g.setAttribute(`color`,new st([_.r,_.g,_.b,_.r,_.g,_.b,_.r,_.g,_.b],3)),c.push(g)}}e.add(i.done({solid:gy(gp.solid,.05)})),e.add($(n6(c),hy(.7)));for(let i=0;i<=t;i++){let t=e.s0+i*n,a=e.at(t,`up`);for(let e of[-2.35,2.35])r.cyl(.2,.26,6.6,`#7a5231`,{at:[e,1.6,0],seg:8}).cyl(.29,.29,.22,`#d9c39a`,{at:[e,4.2,0],seg:8}).cyl(.29,.29,.22,`#d9c39a`,{at:[e,3.2,0],seg:8});r.box(5.6,.26,.3,`#6d4a2c`,{at:[0,4.75,0]}).box(5.2,.22,.26,`#7a5231`,{at:[0,4.05,0]}).box(5.1,.3,.3,`#6d4a2c`,{at:[0,-1.05,0]});for(let n of[-2.35,2.35])e3(e,r,t,n,-1.6,{r:.24,color:`#6d4a2c`});a.add(r.done())}e.on(t=>{e.cue(t,`in`)&&t.fx.sound(`creak`,{gain:.8}),e.cue(t,`mid`,(e.s0+e.s1)/2)&&t.fx.sound(`creak`,{gain:.6,rate:1.2})})}},m6=(e,t,n,r=14,i=e)=>[[e,t],[e,(t+n)/2],...Array.from({length:r+1},(t,a)=>{let o=a/r*Math.PI;return[Math.cos(o)*e,n+Math.sin(o)*i]}),[-e,(t+n)/2],[-e,t]],h6=e=>e.reduce((t,n,r)=>r?t+Math.hypot(n[0]-e[r-1][0],n[1]-e[r-1][1]):0,0),g6=(e,t,n=1)=>e.map(([e,r])=>{let i=Math.hypot(e,r-n)||1;return[e+e/i*t,r+(r-n)/i*t]});function _6(e,t){e.on(n=>{if(!n.riding)return;let r=s(-2,9,Math.min(n.rider-e.s0,e.s1-n.rider));r>.001&&(n.fx.darkness(t.dark*r),n.fx.reverb((t.echo??.7)*r),t.fog&&n.fx.fog(t.fog[0],t.fog[1]*r)),e.cue(n,`in`)&&n.fx.sound(t.sound??`whoosh`,{gain:.8,rate:.8}),e.cue(n,`out`,e.s1)&&n.fx.sound(`whoosh`,{gain:.6,rate:1.2}),t.mid?.forEach(([t,r],i)=>{e.cue(n,`m`+i,e.s0+e.len*r,.25)&&n.fx.sound(t,{gain:.7})})})}function eb(e,t){let n=h6(t.inner),r=t.step??1,i=t.rough??0,a=e.r(0,99),o=i?e=>t.inner.map(([t,n],r)=>{let o=Math.hypot(t,n-1)||1,s=(ut(r*.55+a,e*.33)-.25)*i*(n<-.9?0:1);return[t+t/o*s,n+(n-1)/o*s]}):t.inner,s=s2(e.track,e.s0,e.s1,o,{closed:!!t.closed,step:r,inward:!0});if(e.add($(m3(s,t.lamps,t.ambient),i2(t.wall[0],t.wall[1],t.wall[2],n,{near:t.near,extra:t.extra,u:t.u}))),t.floor){let n=Math.max(...t.inner.map(e=>e[0]))+i*.6+.1,a=t.floor[3];e.add($(m3(s2(e.track,e.s0,e.s1,[[-n,a],[-n/3,a],[n/3,a],[n,a]],{closed:!1,step:r}),t.lamps,t.ambient),i2(t.floor[0],t.floor[1],t.floor[2],n*2,{near:t.near,side:2})))}}function tb(e,t,n){let r=n.d??.7,i=g6(t,r),a=e.r(0,99),o=new O,s=new O(n.color),c=new Z,l=t=>i.map(([r,i])=>{let o=Math.hypot(r,i-1)||1,s=(n.rough??0)*sn(Math.min(t-e.s0,e.s1-t)/5,0,1)*oi(r/o*2.4+a,(i-1)/o*2.4+t*.3);return[r+r/o*s,i+(i-1)/o*s]});if(n.pat||c.raw(s2(e.track,e.s0,e.s1,l,{step:n.step??2,color:(e,t)=>o.copy(s).multiplyScalar(.82+.36*oi(e*.5,t*.9))}),`solid`),n.pat){let t=$(s2(e.track,e.s0,e.s1,l,{step:n.step??2,color:(e,t)=>o.setScalar(.85+.3*oi(e*.5,t*.9))}),function(e,t,n,r){let i=new ii({vertexColors:!0,roughness:.85,flatShading:!0,defines:{USE_UV:``}});return i.defines={...i.defines,USE_UV:``},i.onBeforeCompile=i=>{Object.assign(i.uniforms,{uA:{value:new O(t)},uB:{value:new O(n)},uPer:{value:r},uTime:iy,uNz:oy}),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uA,uB; uniform float uPer,uTime; ${sy}`).replace(`#include <color_fragment>`,`{ vec2 m=vec2(vUv.x*uPer,vUv.y); vec2 w2=fwidth(m); float det=smoothstep(.34,.06,max(w2.x,w2.y)); vec3 alb=uA; ${r2[e]} diffuseColor.rgb=alb*vColor.rgb; }`)},i.customProgramCacheKey=()=>`gpat`+e,i}(n.pat[0],n.color,n.pat[1],h6([...i,i[0]])));t.castShadow=t.receiveShadow=!0,e.add(t)}else e.add(c.done());for(let i of[e.s0,e.s1])e.at(i).add(new Z().extrude(g6(t,r*1.05),n.faceD??.5,n.face??n.color,{holes:[t.slice().reverse()]}).done())}var nb=(e,t,n,r,i,a=1)=>t.map((t,o)=>{let[s,c]=n(o);return{p:e.pt(t,s,c),c:new O(typeof r==`string`?r:r(o)).multiplyScalar(a),r:i}}),rb=e=>{let t=m6(2.75,-1.25,1.5,14,2.9),n=o6(e.s0+3,e.s1-1,7),r=e=>[e%2?2.3:-2.3,2.5],i=nb(e,n,r,`#ffbd7a`,8.5,1.15);eb(e,{inner:t,wall:[`brick`,`#a0523c`,`#51443e`],lamps:i,ambient:`#1c1512`,floor:[`gravel`,`#4a4038`,`#2a2420`,-1.2]}),tb(e,t,{color:`#b05a40`,d:.75,face:`#b8a68c`,pat:[`brick`,`#6a5148`]}),e.add($(m3(n6(n.map(n=>s2(e.track,n+3.2,n+3.9,g6(t,-.14),{closed:!1,inward:!0,step:.7,color:`#b9a88e`}))),i,`#1c1512`),uy)),g4(e,new Z().box(.34,.1,.34,`#1b1614`,{at:[0,.32,0],glow:1}).box(.24,.5,.24,`#ffc070`,{glow:2.6}).box(.34,.08,.34,`#1b1614`,{at:[0,-.3,0],glow:1}).rod([0,.36,0],[.42,.42,0],.03,`#1b1614`,{glow:1}).geometry(),gp.glow,7,(e,t)=>{let[n,i]=r(e);t.position.set(n,i,0),n<0&&(t.rotation.y=Math.PI)},{a:e.s0+3,b:e.s1-1});for(let t of[e.s0,e.s1]){let n=e.at(t),r=new Z,i=t===e.s0?.3:-.3;for(let t=0;t<=14;t++){let n=t/14*Math.PI;r.box(.75,.62,.5,t===7?`#efe3cb`:r4(`#d3c2a4`,e.r(-.14,.08)),{at:[Math.cos(n)*3.15,1.5+Math.sin(n)*3.3,i],rot:[0,0,n*180/Math.PI],s:t===7?1.25:1})}for(let t of[-3.15,3.15])for(let n=0;n<4;n++)r.box(.8,.62,.5,r4(`#d3c2a4`,e.r(-.14,.08)),{at:[t,-1+n*.68,i]});n.add(r.done())}_6(e,{dark:.92,echo:1})},ib=e=>{let t=t4(e.p.color??4,.5),n=c2(3.4,22,0,1.15).map(([e,t])=>[e*1.02,Math.max(-1.25,t*1.08)]),r=o6(e.s0+2,e.s1-1,4.5),i=e=>[(e%2?1:-1)*2.7,[-.6,.4,-.7,1.3][e%4]],a=nb(e,r,i,n=>(e.p.color??4)===9?t4(9,n*.13):n%3==2?n4(t,`#b070ff`,.55):t,7.5,.95);eb(e,{inner:n,wall:[`rock`,`#6d6f86`,`#3d3f58`],lamps:a,ambient:`#0b0d18`,rough:2.2,step:.8,closed:!0,near:.5}),tb(e,n,{color:e.ctx.theme===`desert`?`#c47a4c`:`#8f8d84`,d:1.8,rough:2.6,pat:[`rock`,`#5c5f56`]});let o=new Z().cone(.32,1,`#ffffff`,{at:[0,-.5,0],rot:[180,0,0],seg:6}).geometry(),s=Math.round(e.len*e.by(.7,1.3,1.8)),c=new O,l=Array.from({length:s*2},(t,n)=>{let r=n<s,i=r?e.r(-2.4,2.4):(n%2?1:-1)*e.r(1.75,2.9);return{s:e.r(e.s0+.5,e.s1-.5),x:i,y:r?4.75-.24*i*i:-1.3,h:r?e.r(.4,Math.abs(i)<1.4?1.5:2.4):e.r(.3,1.3),w:e.r(.5,1.2),up:r}}),u=new R,d=new L;m4(e,o,uy,l.length,(t,n)=>{let r=l[t];return e.move(u,r.s),n.position.set(r.x,r.y,0),r.up||(n.rotation.x=Math.PI),n.rotation.z=e.r(-.1,.1),n.scale.set(r.w,r.h,r.w),u.matrix},{color:(t,n)=>{let r=l[t];e.pt(r.s,r.x*.8,r.up?r.y-r.h:r.y+r.h,0,d),n.set(`#14172a`);for(let e of a){let t=e.p.distanceTo(d);t<6.5&&n.add(c.copy(e.c).multiplyScalar((1-t/6.5)**2*.7))}}}),m4(e,new Z().lathe([[0,.52],[.18,.5],[.33,.38],[.4,.2],[.3,.16],[.08,.2]],`#ffffff`,{glow:1.7,seg:10}).cyl(.06,.1,.4,`#8d93b8`,{at:[0,0,0],glow:1,seg:6}).geometry(),gp.glow,r.length*5,(t,n)=>{let a=Math.floor(t/5),[o,s]=i(a),c=t%5;return e.move(u,r[a]+e.r(-.9,.9)),n.position.set(o+Math.sign(o)*(.35+e.r(0,.35)),s-.5+e.r(-.35,.35),0),n.rotation.set(e.r(-.3,.3),0,Math.sign(o)*e.r(.1,.7)),n.scale.setScalar(c?e.r(.45,.95):1.7),u.matrix},{color:(e,t)=>t.copy(a[Math.floor(e/5)].c)}),m4(e,new Z().cone(.2,1.5,`#ffffff`,{at:[0,.6,0],glow:1.2,seg:5}).cone(.14,1,`#ffffff`,{at:[.22,.35,.06],rot:[0,0,-28],glow:1,seg:5}).cone(.12,.8,`#ffffff`,{at:[-.18,.28,.1],rot:[12,0,30],glow:1,seg:5}).geometry(),gp.glow,Math.floor(e.len/6),(t,n)=>{let r=t%2?-1:1;return e.move(u,e.s0+5+t*6),n.position.set(r*2.75,e.r(-1,2.6),0),n.rotation.z=r*(n.position.y>1?1.9:.8),n.scale.setScalar(e.r(.7,1.3)),u.matrix},{color:(e,t)=>t.set(e%2?`#8f6bff`:`#46c8ff`).multiplyScalar(.75)});let f=new X({n:e.by(50,120,200),glow:2.2,sway:.5,init:(t,n)=>{let r=a[t%a.length];n.p.copy(r.p).add(new L(e.r(-2,2),e.r(-1,2),e.r(-2,2))),n.v.set(0,e.r(.1,.4),0),n.c.copy(r.c),n.life=e.r(3,6),n.delay=e.r(0,9),n.size=e.r(.025,.07)}});e.add(f.mesh),ab(e,`#77766f`),_6(e,{dark:.97,echo:1,mid:[[`chime`,.5]]})};function ab(e,t,n=4.6){let r=new R;m4(e,new Z().ball(1,`#ffffff`,{detail:1}).geometry(),gp.solid,34,(t,i)=>{let a=t%2,o=e.r(-.35,Math.PI+.35),s=n+e.r(-.35,.7);return e.move(r,a?e.s1:e.s0),i.position.set(Math.cos(o)*s,1+Math.sin(o)*s,e.r(-.7,.7)),i.scale.set(e.r(.7,1.4),e.r(.6,1.2),e.r(.7,1.3)),i.rotation.set(e.r(0,6),e.r(0,6),e.r(0,6)),r.matrix},{shadow:!0,color:(n,r)=>r.set(r4(t,e.r(-.25,.1)))})}var ob=e=>{let t=[[2.9,-1.3],[3,.6],[2.8,2.6],[1.6,3.7],[0,4],[-1.6,3.7],[-2.8,2.6],[-3,.6],[-2.9,-1.3]],n=o6(e.s0+3,e.s1-1,6),r=e=>[(e%2?1:-1)*1.45,2.75],i=nb(e,n,r,`#ffa94f`,8,1.2);eb(e,{inner:t,wall:[`rock`,`#7a5a40`,`#4d3626`],lamps:i,ambient:`#130d08`,rough:1.1,step:.9,floor:[`gravel`,`#5a4531`,`#33261a`,-1.25]}),tb(e,t,{color:`#a5835f`,d:1.4,rough:2,pat:[`rock`,`#6b5038`]});let a=`#a3713f`,o=`#7d5430`,s=o6(e.s0+.4,e.s1,3).map(t=>{let n=new R;e.move(n,t);let r=new Z().box(.32,5,.32,a,{at:[2.35,1.1,0],glow:1}).box(.32,5,.32,a,{at:[-2.35,1.1,0],glow:1}).box(5.6,.36,.36,o,{at:[0,3.55,0],glow:1}).box(.2,1.5,.2,o,{at:[1.85,3,0],rot:[0,0,45],glow:1}).box(.2,1.5,.2,o,{at:[-1.85,3,0],rot:[0,0,-45],glow:1}).geometry().clone();return r.rotateZ(e.r(-.02,.02)),r.applyMatrix4(n.matrix)});e.add($(m3(n6(s),i,`#1d140c`),uy));let c=new Z;g3(e,c,[-.6,.35,1.3,2.2].flatMap(e=>[-1,1].map(t=>({p:[[t*2.62,e],[t*2.66,e],[t*2.66,e+.34],[t*2.62,e+.34]],c:`#8a5f38`,b:`solid`,step:1.5})))),e.add($(m3(c.geometry(),i,`#1d140c`),new en({vertexColors:!0,side:2})));let l=m4(e,new Z().rod([0,0,0],[0,-.55,0],.018,`#1b1614`,{glow:1}).box(.3,.07,.3,`#2a2018`,{at:[0,-.55,0],glow:1}).box(.2,.36,.2,`#ffc060`,{at:[0,-.77,0],glow:2.8}).box(.3,.06,.3,`#2a2018`,{at:[0,-.98,0],glow:1}).geometry(),gp.glow,n.length,()=>void 0);l.frustumCulled=!1;let u=new R,d=new _n,f=new ni,p=n.map(t=>(e.move(u,t),u.matrix.clone())),m=new Z;n.forEach((t,n)=>{let r=n%2?-1:1,i=new Z,a=e=>e;if(n%3==0)i.cyl(.36,.36,.95,`#8b5a30`,{at:a([r*2.15,-.75,0]),glow:1,seg:10}).cyl(.39,.39,.08,`#55565c`,{at:a([r*2.15,-.5,0]),glow:1,seg:10}).cyl(.39,.39,.08,`#55565c`,{at:a([r*2.15,-1,0]),glow:1,seg:10});else if(n%3==1)i.box(.75,.7,.75,`#a87842`,{at:a([r*2.1,-.9,0]),glow:1,rot:[0,20,0]}).rod([r*2.3,-1.2,.6],[r*2.5,.2,.6],.04,`#8b5a30`,{glow:1}).box(.1,.1,.9,`#a9b0bd`,{at:a([r*2.5,.2,.6]),glow:1});else for(let t=0;t<6;t++)i.ball(e.r(.15,.32),`#ffce3a`,{at:a([r*e.r(1.8,2.5),-1.15+e.r(0,.3),e.r(-.5,.5)]),glow:1.3,detail:0});e.move(u,t+2.6),m.raw(i.geometry().clone().applyMatrix4(u.matrix),`glow`)}),e.add($(m3(m.geometry(),i,`#2a1d12`),uy));let h=new X({n:e.by(24,60,90),shape:`star`,glow:2,fin:.5,fout:.5,init:(t,n)=>{let r=t%2?1:-1;e.pt(e.r(e.s0,e.s1),r*e.r(2.4,2.9),e.r(-1,3),0,n.p),n.c.set(`#ffd45a`),n.life=e.r(.5,1.2),n.delay=e.r(0,9),n.size=e.r(.08,.2)}});e.add(h.mesh);for(let t of[e.s0,e.s1]){let n=e.at(t),r=t===e.s0?.6:-.6;n.add(new Z().box(.55,5.4,.55,a,{at:[2.75,1.1,r]}).box(.55,5.4,.55,a,{at:[-2.75,1.1,r]}).box(7,.62,.62,o,{at:[0,4.1,r]}).box(2.7,.95,.16,`#c9975a`,{at:[0,4.95,r*1.2],rot:[0,0,-3]}).rod([-.75,4.65,r*1.5],[.75,5.25,r*1.5],.05,`#6d4a2c`).rod([.75,4.65,r*1.5],[-.75,5.25,r*1.5],.05,`#6d4a2c`).box(.6,.12,.08,`#8d95a5`,{at:[.72,5.22,r*1.5],rot:[0,0,-52]}).box(.6,.12,.08,`#8d95a5`,{at:[-.72,5.22,r*1.5],rot:[0,0,52]}).done())}ab(e,`#8a6a4b`,5),e.on(e=>{n.forEach((t,n)=>{let[i,a]=r(n);d.position.set(i,a+.75,0),d.rotation.set(Math.sin(e.time*1.7+n)*.16,0,Math.sin(e.time*1.3+n*2)*.22),d.updateMatrix(),l.setMatrixAt(n,f.multiplyMatrices(p[n],d.matrix))}),l.instanceMatrix.needsUpdate=!0}),_6(e,{dark:.95,echo:.9,mid:[[`creak`,.35],[`clank`,.7]]})},sb=e=>{let t=e.p.color??9,n=t===9?.022:0,r=t4(t===9?4:t),i=c2(3.5,24,0,1.1),a=Y({u:{uCol:{value:new O(r)},uRb:{value:n}},frag:`vec3 c=uRb>0.?hsl(fract(vUv.y*uRb-uTime*.12),1.,.55):uCol; float x=abs(vUv.x-.5)*2.; float r=smoothstep(.86,1.,abs(fract(vUv.y/2.5+.02*sin(vUv.x*40.))-.5)*2.); col=vec3(.006,.008,.02)+c*r*(.35+.3*x)*smoothstep(1.,.9,x)+c*.04;`}),o=Y({u:{uCol:{value:new O(r)},uRb:{value:n}},frag:`vec3 c=uRb>0.?hsl(fract(vUv.y*uRb-uTime*.12),1.,.55):uCol; float d=abs(fract(vUv.y/2.5)-.5)*2.; vec2 h=abs(fract(vec2(vUv.x*48.,vUv.y*2.))-.5); float gr=smoothstep(.44,.5,max(h.x,h.y))*smoothstep(.3,.05,fwidth(vUv.y)*2.); col=vec3(.008,.009,.024)+c*(pow(d,7.)*.42+gr*.05);`});e.add($(s2(e.track,e.s0,e.s1,i,{step:1,inward:!0}),o)),e.add($(s2(e.track,e.s0,e.s1,[[-2.7,-1.15],[2.7,-1.15]],{closed:!1,step:1}),a));let s=n2(r,{mode:`chase`,pitch:40,speed:.9,base:.75,gain:1.5,rainbow:n}),c=o6(e.s0+.3,e.s1-.4,2.5);e.add($(_3(e,c,c2(3.38,6,0,1.1).map(([e,t])=>[e*.98,t]),.16,!0),s));let l=n2(r,{mode:`chase`,pitch:18,speed:1.6,base:.35,gain:1.6,rainbow:n});e.add($(n6([[-2.62,-1.05],[2.62,-1.05],[-3.2,1.9],[3.2,1.9]].map(([t,n])=>s2(e.track,e.s0,e.s1,c2(.05,4,t,n),{step:1}))),l)),tb(e,i,{color:`#454a78`,d:.35,face:`#3a4070`,pat:[`panel`,`#2f3460`]}),e.add($(_3(e,o6(e.s0,e.s1-.5,10),c2(4,24,0,1.1),.4,!0,!1),s));for(let t of[e.s0,e.s1])e.at(t).add(new Z().torus(3.62,.13,r,{at:[0,1.1,t===e.s0?.3:-.3],seg:6,glow:2.4,rot:[0,0,0]}).torus(3.92,.07,`#ffffff`,{at:[0,1.1,t===e.s0?.3:-.3],seg:32,glow:1.6}).done());e.on(t=>{s.u.uHead.value=t.riding&&t.rider>e.s0-10&&t.rider<e.s1?t.rider+14:-1e5,e.cue(t,`fl`)&&t.fx.flash(r,.15,.3)}),_6(e,{dark:.96,echo:.5,sound:`laser`})},cb=null,lb=e=>{let t=Y({u:{uStar:{value:function(){if(cb)return cb;let e=new Uint8Array(262144),t=gt(77),n=new O,r=new Float32Array(196608);for(let e=0;e<96;e++)for(let i=0;i<2;i++){if(t()>(i?.55:.94))continue;let a=.22+.4*t(),o=t(),c=(.3+.55*t())*(512/96/2),l=(e+.5)*512/96+(t()-.5)*2,u=.35+.65*t(),d=t();n.set(d<.22?`#ff9af2`:d<.55?`#7fb0ff`:`#e6f1ff`);for(let e=0;e<128;e++){let t=((e/128-o)%1+1)%1/a;if(t>1)continue;let i=t**3.6*(1-s(.95,1,t))*u;for(let t=Math.floor(l-c-1);t<=l+c+1;t++){let a=Math.max(0,1-Math.abs(t+.5-l)/(c+.5)),o=i*Math.min(1,a*1.7),s=(e*512+(t+512)%512)*3;r[s]+=n.r*o,r[s+1]+=n.g*o,r[s+2]+=n.b*o}}}for(let t=0;t<65536;t++){for(let n=0;n<3;n++)e[t*4+n]=255*Math.sqrt(Math.min(1,r[t*3+n]));e[t*4+3]=255}return cb=ay(e,512,128)}()}},frag:`
    vec3 s1=texture2D(uStar,vec2(vUv.x,vUv.y*.0145+uTime*1.35)).rgb, s2=texture2D(uStar,vec2(vUv.x*2.+.31,vUv.y*.021+uTime*1.05)).rgb;
    vec4 n=texture2D(uNz,vec2(abs(vUv.x-.5)*.5+vUv.y*.0009,vUv.y*.0016+uTime*.05)); float w=fract(vUv.y*.021+uTime*1.05);
    col=vec3(.004,.006,.022)+(s1*s1*2.5+s2*s2*1.25)*(.85+1.1*w*w*w*w)+mix(vec3(.07,.16,.95),vec3(.85,.1,.95),smoothstep(.3,.7,n.g))*n.r*n.r*.6;`}),n=c2(4.6,32,0,1.1);e.add($(s2(e.track,e.s0,e.s1,n,{step:1.5,inward:!0}),t)),tb(e,n,{color:`#5a62a8`,d:.4,face:`#4a5296`,pat:[`panel`,`#3c4380`]});let r=n2(`#6aa8ff`,{mode:`chase`,pitch:30,speed:1.4,base:.35,gain:1.9});e.add($(_3(e,o6(e.s0,e.s1-.6,7),c2(5.1499999999999995,28,0,1.1),.5,!0,!1),r));let i=[e.s0,e.s1].map((t,n)=>{let r=e.at(t),i=n?-.35:.35,a=new R;a.position.set(0,1.1,i),r.add(a);let o=new Z(`metal`).torus(4.85,.34,`#c9d4f2`,{seg:44,tubeSeg:8}).torus(4.55,.1,`#7fb4ff`,{seg:44,glow:3});for(let e=0;e<9;e++){let t=e/9*I;o.box(.7,.42,.75,`#5a66a8`,{at:[Math.cos(t)*4.949999999999999,Math.sin(t)*4.949999999999999,0],rot:[0,0,t*180/Math.PI]}).box(.2,.2,.8,`#ffffff`,{at:[Math.cos(t)*4.949999999999999,Math.sin(t)*4.949999999999999,0],rot:[0,0,t*180/Math.PI],glow:2})}return a.add(o.done()),a});e.on(t=>{i[0].rotation.z=t.time*.4,i[1].rotation.z=-t.time*.4,e.cue(t,`w`,e.s0,.08)&&(t.fx.sound(`warp`),t.fx.flash(`#9cc6ff`,.9,.45),t.fx.shake(.5,.8)),t.riding&&t.rider>e.s0&&t.rider<e.s1&&t.fx.shake(.14,.1),e.cue(t,`e`,e.s1,.05)&&(t.fx.flash(`#ffffff`,.8,.4),t.fx.sound(`boom`,{gain:.6,rate:1.3}))}),_6(e,{dark:1,echo:.3,sound:`warp`})},ub=e=>{let t=e.p.color??6,n=e.p.spin??1,r=e4(t===9?6:t),i=c2(3.7,32,0,1.1),a={uCol:{value:r},uSpin:{value:n},uRb:{value:+(t===9)}},o=Y({u:a,frag:`float an=vUv.x*6.283-uTime*uSpin*1.7; float tw=vUv.y*.34; float s=sin(an*4.+tw*4.); float w=fwidth(an*4.+tw*4.); float k=smoothstep(-w,w,s);
    float s2=smoothstep(.93,1.,cos(an*4.+tw*4.)); float rg=fract(vUv.y/3.); vec3 c=uRb>.5?hsl(fract(an*.159+vUv.y*.02),1.,.52):uCol;
    vec2 d=vec2(fract((an*4.+tw*4.)/6.283)-.5,fract(vUv.y*.8)-.5); float bulb=smoothstep(.2,.08,length(d*vec2(2.6,1.)));
    float lit=.35+.4*pow(.5+.5*cos((vUv.y/3.-uTime*1.2)*6.283),4.)+.5*exp(vV.z*.12);
    col=mix(vec3(.012,.01,.03),c*.85,k)*lit+c*s2*.7+mix(c,vec3(1.,.95,.8),.7)*bulb*1.5*k;`});e.add($(s2(e.track,e.s0,e.s1,i,{step:1,inward:!0}),o));let s=Y({u:a,frag:`float an=vUv.x*6.283-uTime*uSpin*1.7; float s=sin(an*4.+vUv.y*1.36); vec3 c=uRb>.5?hsl(fract(an*.159+vUv.y*.02),1.,.52):uCol; float l=.45+.55*max(0.,vN.y*.8+.3); col=mix(vec3(.95),c,smoothstep(-.05,.05,s))*l;`}),c=s2(e.track,e.s0,e.s1,g6(i,.3,1.1),{step:1});e.add($(c,s));for(let t of[e.s0,e.s1]){let n=e.at(t),i=t===e.s0?.25:-.25,a=new Z(`metal`).torus(3.95,.42,`#f2f4f8`,{at:[0,1.1,i],seg:40,tubeSeg:8});for(let e=0;e<24;e++){let t=e/24*I;a.sphere(.13,e%2?`#ffffff`:`#`+r.getHexString(),{at:[Math.cos(t)*3.95,1.1+Math.sin(t)*3.95,i*2.3],glow:2.4,seg:6})}for(let e of[-1,1])a.cyl(.5,.5,.7,`#3a3f4e`,{at:[e*2.4,-2.7,i],rot:[90,0,0],seg:14});a.box(7,.4,1,`#4a5063`,{at:[0,-3.3,i]}),n.add(a.done())}e.on(t=>{t.riding&&t.rider>e.s0&&t.rider<e.s1&&t.fx.shake(.06,.1)}),_6(e,{dark:.95,echo:.6,sound:`warp`})},db=(e,t,n)=>new Z().raw(Q([{at:[0,0,.62],w:.02,h:.05},{at:[0,0,.35],w:.06,h:.12},{at:[0,0,0],w:.13,h:.27},{at:[0,0,-.32],w:.12,h:.21},{at:[0,-.02,-.52],w:.03,h:.05}],{seg:8,sub:2,color:e,belly:t,paint:n?(e,t,r)=>{(e>.42&&e<.52||e>.7&&e<.78)&&r.set(n)}:void 0})).extrude([[-.02,0],[.32,.3],[.22,0],[.32,-.3]],.03,t,{at:[0,0,.56],rot:[0,-90,0]}).extrude([[-.2,.18],[.25,.2],[.3,.42],[.05,.38]],.03,e,{at:[0,0,0],rot:[0,-90,0]}).sphere(.035,`#0b0b12`,{at:[.1,.06,-.36],seg:5}).sphere(.035,`#0b0b12`,{at:[-.1,.06,-.36],seg:5}).geometry(),fb={t_brick:rb,t_cave:ib,t_mine:ob,t_neon:sb,t_warp:lb,t_vortex:ub,t_aqua:e=>{let t=c2(3.1,24,0,1.1),n=c2(13,26,0,1.5),r=Y({side:1,frag:`vec3 D=normalize(vW-cameraPosition); float k=smoothstep(-.15,.95,D.y); vec2 q=vec2(vUv.x*26.,vUv.y*.8); float ca=pow(1.-abs(vn(q+uTime*.35)+vn(q*1.6-uTime*.4+5.)-1.),9.); float sh=pow(fbm(vec2(vUv.y*.3+uTime*.06,vUv.x*3.)),2.)*1.8; vec3 deep=vec3(.002,.035,.11), top=vec3(.03,.42,.66); col=mix(deep,top,k)*(.7+sh*(.2+k))+vec3(.3,.85,.9)*ca*k*k*.8;`});e.add($(s2(e.track,e.s0,e.s1,n,{step:3}),r));let i=Y({side:0,blend:!0,frag:`vec3 V=normalize(cameraPosition-vW); float e=pow(1.-abs(dot(V,normalize(vN))),1.6); vec2 q=vec2(vUv.x*30.,vUv.y*.4); float ca=vn(q+uTime*.4)*vn(q*1.8-uTime*.3); col=mix(vec3(.05,.42,.68),vec3(.7,.95,1.),e*.8+ca*.55); a=.34+.5*e+ca*.2;`});e.add($(s2(e.track,e.s0,e.s1,n,{step:3}),i,9));for(let t of[e.s0,e.s1]){let n=e.at(t),r=c2(3.25,24,0,1.1),i=new Z().extrude(c2(13.35,30,0,1.5),.6,`#1d6f94`,{holes:[r.slice().reverse()]}),a=t===e.s0?.35:-.35;i.torus(3.45,.3,`#ffd45a`,{at:[0,1.1,a],seg:32}).torus(13.2,.45,`#e9f3f7`,{at:[0,1.5,0],seg:40});for(let e=0;e<12;e++){let t=e/12*I;i.sphere(.9,`#8fe0f0`,{at:[Math.cos(t)*8.3,1.5+Math.sin(t)*8.3,a*.5],s:[1,1,.25],glow:1.1,seg:12}).torus(.95,.14,`#ffd45a`,{at:[Math.cos(t)*8.3,1.5+Math.sin(t)*8.3,a],seg:18})}n.add(i.done())}let a=Y({blend:!0,side:2,frag:`float fd=exp(vV.z*.07); float hl=smoothstep(.99,1.,sin(vUv.x*6.283*3.+.6)); float gl=smoothstep(.96,1.,sin(vUv.x*22.+vUv.y*.5)); col=vec3(.75,.95,1.); a=(hl*.22+gl*.1+.025)*fd+.012;`});e.add($(s2(e.track,e.s0,e.s1,t,{step:1.5}),a,6)),e.add($(m3(n6(o6(e.s0+3,e.s1-1,6).map(n=>s2(e.track,n,n+.35,t,{step:.35,inward:!0,color:`#d9a842`}))),[],`#8fb4c0`),new en({vertexColors:!0,side:2}))),e.add($(s2(e.track,e.s0,e.s1,[[-2,-1.25],[2,-1.25]],{closed:!1,step:1.5}),i2(`tile`,`#c7b48a`,`#6e7f86`,4,{near:.5,side:2,extra:`alb*=vec3(.35,.7,.85)*(.8+1.4*pow(vn(m*1.6+uTime*.6)*vn(m*2.7-uTime*.5),1.2)); emi=alb*.5;`})));let o=e=>(e.emissiveIntensity=.55,e.emissive.set(`#4a90a4`),e),s=[db(`#ff8a1f`,`#fff1d8`,`#ffffff`),db(`#2f8fff`,`#ffe14d`),db(`#ffd21f`,`#ffffff`,`#1c2a4a`),db(`#c9d8e6`,`#ffffff`)],c=Math.round(e.len*e.by(.3,.65,1)),l=new _n,u=new ni,d=new R,f=o(a2(fy,{amp:.14,k:4,speed:9,len:1.3})),p=s.map((t,n)=>{let r=m4(e,t,f,c,()=>void 0);return r.frustumCulled=!1,{m:r,f:Array.from({length:c},(t,r)=>{let i=Math.floor(r/7),a=(i*2.4+n*1.3)%I;return{s0:(i*17.3+n*9)%e.len+e.r(-2.5,2.5),a:a+e.r(-.25,.25),r:4.6+(i*1.9+n)%5+e.r(-.7,.7),v:(n%2?1:-1)*e.r(2,3.4),k:e.r(.7,1.4)*(n===3?.7:1.2),ph:e.r(0,6)}})}}),m=new R;m.matrixAutoUpdate=!1,e.object.add(m);let h=new R;m.add(h);let g=o(a2(fy,{amp:.9,k:.32,speed:1.5,len:9,y:!0}));g.emissive.set(`#1c4a66`);let _=new Z().raw(Q([{at:[0,.35,6.4],w:.25,h:.16},{at:[0,.3,4.4],w:.55,h:.5},{at:[0,.1,1.4],w:1.4,h:1.25},{at:[0,0,-1.8],w:1.9,h:1.6,hb:1.5},{at:[0,.05,-4.4],w:1.65,h:1.15,hb:1.35},{at:[0,.1,-6.2],w:.8,h:.5,hb:.6},{at:[0,.1,-6.8],w:.2,h:.14}],{seg:18,sub:4,color:`#3b6fa0`,belly:`#eaf4f8`,paint:(e,t,n)=>{Math.sin(t)<-.35&&e>.45&&Math.sin(t*26)>.25&&n.multiplyScalar(.72)}})).raw(Q([{at:[0,.35,6.3],w:.35,h:.1},{at:[1.1,.4,7],w:.55,h:.09},{at:[2.2,.55,7.9],w:.12,h:.04}],{color:`#33618f`,seg:8})).raw(Q([{at:[0,.35,6.3],w:.35,h:.1},{at:[-1.1,.4,7],w:.55,h:.09},{at:[-2.2,.55,7.9],w:.12,h:.04}],{color:`#33618f`,seg:8})).raw(Q([{at:[1.4,-.8,-2.8],w:.6,h:.18},{at:[2.6,-1.5,-1.9],w:.6,h:.12},{at:[3.7,-2.1,-.6],w:.15,h:.05}],{color:`#33618f`,seg:8})).raw(Q([{at:[-1.4,-.8,-2.8],w:.6,h:.18},{at:[-2.6,-1.5,-1.9],w:.6,h:.12},{at:[-3.7,-2.1,-.6],w:.15,h:.05}],{color:`#33618f`,seg:8})).sphere(.17,`#0a0d14`,{at:[1.56,.1,-4.2],seg:10,smooth:!0}).sphere(.17,`#0a0d14`,{at:[-1.56,.1,-4.2],seg:10,smooth:!0}).sphere(.06,`#ffffff`,{at:[1.7,.17,-4.26],glow:1.5,seg:6}).sphere(.06,`#ffffff`,{at:[-1.7,.17,-4.26],glow:1.5,seg:6});h.add(_.build({materials:{smooth:g}}));let v=new X({n:e.by(50,120,200),shape:`bubble`,sway:.35,alpha:.8,init:(t,n)=>{let r=e.r(0,I),i=e.r(3.6,9);e.pt(e.r(e.s0,e.s1),Math.cos(r)*i,Math.sin(r)*i-2,0,n.p),n.v.set(0,e.r(.8,2),0),n.c.set(`#d8f6ff`),n.life=e.r(2,5),n.delay=e.r(0,9),n.size=e.r(.06,.24)}});e.add(v.mesh);let y=new Z;for(let t=0;t<5;t++)y.raw(Q([{at:[t*.3-.6,0,e.r(-.3,.3)],w:.13,h:.03},{at:[t*.3-.5,1.6,0],w:.2,h:.03},{at:[t*.3-.7,e.r(2.6,4),0],w:.03,h:.02}],{color:t%2?`#1f8f6a`:`#37b56a`,seg:5,up:[0,0,1]}));y.ball(.9,`#ff6f8f`,{at:[1.7,.1,.3],detail:1,s:[1,.8,1]}).cyl(.22,.4,1.4,`#ffa14d`,{at:[-1.8,.4,-.2],seg:7}).cyl(.16,.3,1.9,`#ffb86b`,{at:[-2.2,.6,.2],seg:7}),g4(e,y.geometry(),gy(o(gp.solid.clone()),.18),5,(t,n)=>{let r=(t%2?1:-1)*e.r(3.6,8);n.position.set(r,-2.9+Math.max(0,Math.abs(r)-5)*.13,0),n.rotation.y=e.r(-.6,.6),n.scale.setScalar(e.r(.8,1.5))}),e.add($(s2(e.track,e.s0+.4,e.s1-.4,[[-12,.4],[-8,-2.3],[-3.5,-2.75],[0,-2.9],[3.5,-2.75],[8,-2.3],[12,.4]],{closed:!1,step:2}),i2(`plain`,`#7fa7a0`,`#7fa7a0`,26,{near:.1,side:2,extra:`float cz=pow(1.-abs(vn(m*.8+uTime*.4)+vn(m*1.3-uTime*.45+5.)-1.),8.); alb*=vec3(.16,.42,.5)*(.8+.5*fbm(m*1.7)); emi=alb*.45+vec3(.25,.7,.7)*cz*.3;`})));let b=0;e.on(t=>{for(let{m:n,f:r}of p)r.forEach((r,i)=>{let a=(r.s0+t.time*r.v)%e.len;a<0&&(a+=e.len),e.move(d,e.s0+a);let o=r.a+Math.sin(t.time*.4+r.ph)*.2;l.position.set(Math.cos(o)*r.r,1.2+Math.sin(o)*r.r,0),l.rotation.set(0,r.v>0?0:Math.PI,0),l.scale.setScalar(r.k),l.updateMatrix(),n.setMatrixAt(i,u.multiplyMatrices(d.matrix,l.matrix))}),n.instanceMatrix.needsUpdate=!0;let n=t.riding&&t.rider>e.s0-30;b=n?Math.min(1,Math.max(0,(t.rider-e.s0)/e.len)):.32+.1*Math.sin(t.time*.3);let r=n?t.rider+25-17*r3(b,0,.45):e.s0+14;e.move(m,Math.min(e.s1-8,Math.max(e.s0+8,r)));let i=Math.PI*(1-.44*r3(b,.4,.9));h.position.set(Math.cos(i)*6.4,1.6+Math.sin(i)*6.3+.3*Math.sin(t.time*.8),0),h.rotation.set(.12*Math.sin(t.time*.75),0,-(Math.PI-i)*.6),e.cue(t,`wh`,e.s0+e.len*.35)&&t.fx.sound(`horn`,{rate:.35,gain:.5})}),_6(e,{dark:.6,echo:.8,sound:`gulp`,fog:[`#063a5c`,.1]})},t_ice:e=>{let t=c2(3.3,20,0,1.15).map(([e,t])=>[e,Math.max(-1.2,t)]),n=o6(e.s0+3,e.s1-1,5.5),r=nb(e,n,e=>[(e%2?1:-1)*2.9,.2],e=>e%3==1?`#8a9bff`:`#6fe0ff`,8.5,1.05);eb(e,{inner:t,wall:[`ice`,`#1c5fa6`,`#7fd0ee`],lamps:r,ambient:`#1b3a5c`,rough:1.1,step:.8,closed:!0,near:.5}),tb(e,t,{color:`#a9dcf2`,d:.9,rough:1.2,face:`#d9f3fc`});let i=new R,a=Math.round(e.len*e.by(1,2,2.8)),o=new ii({vertexColors:!0,roughness:.12,metalness:.05,emissive:`#58c4ee`,emissiveIntensity:.55,flatShading:!0});m4(e,new Z().cone(.17,1,`#dff7ff`,{at:[0,-.5,0],rot:[180,0,0],seg:6}).geometry(),o,a,(t,n)=>{let r=e.r(-2.5,2.5);e.move(i,e.r(e.s0,e.s1)),n.position.set(r,4.62-.26*r*r,0);let a=e.r(.5,1.4);return n.scale.set(a,e.r(.3,Math.abs(r)<1.3?1.4:2.2),a),i.matrix});let s=new Z;for(let t=0;t<7;t++){let t=e.r(-.7,.7),n=e.r(.8,2.2);s.cyl(.02,.24,n,`#e6fbff`,{at:[Math.sin(t)*n*.5+e.r(-.3,.3),Math.cos(t)*n*.5,e.r(-.4,.4)],rot:[e.r(-15,15),0,-t*180/Math.PI],seg:6})}m4(e,s.geometry(),o,n.length,(t,r)=>{let a=t%2?1:-1;return e.move(i,n[t]),r.position.set(a*3,-.9,0),r.rotation.z=a*.55,r.scale.setScalar(e.r(.8,1.15)),i.matrix});let c=new X({n:n.length,static:!0,glow:.7,init:(e,t)=>{t.p.copy(r[e].p),t.c.copy(r[e].c),t.size=1.9}}),l=new X({n:e.by(60,150,240),shape:`star`,glow:1.8,sway:.4,fin:.4,fout:.4,init:(t,n)=>{let r=e.r(0,I),i=e.r(1.4,3);e.pt(e.r(e.s0,e.s1),Math.cos(r)*i,1.2+Math.sin(r)*i,0,n.p),n.v.set(0,-.2,0),n.c.set(`#dff8ff`),n.life=e.r(1,2.6),n.delay=e.r(0,9),n.size=e.r(.03,.12)}});e.add(c.mesh),e.add(l.mesh);for(let t of[e.s0,e.s1]){let n=e.at(t),r=new Z;for(let t=0;t<18;t++){let n=-.3+t/17*(Math.PI+.6),i=e.r(1,2.6);r.cyl(.03,.4,i,t%3?`#cdeffb`:`#ffffff`,{at:[Math.cos(n)*(3.7+i*.4),1.15+Math.sin(n)*(3.7+i*.4),0],rot:[0,0,n*180/Math.PI-90],seg:6})}n.add(r.done({solid:o}))}_6(e,{dark:.8,echo:1,sound:`ice`,mid:[[`ice`,.5]]})},t_torii:e=>{let t=`#e2401f`,n=o6(e.s0,e.s1,e.by(1.7,1.2)),r=new Z().cyl(.2,.24,4.7,t,{at:[2.02,1,0],seg:10}).cyl(.2,.24,4.7,t,{at:[-2.02,1,0],seg:10}).cyl(.27,.3,.8,`#1c1a1e`,{at:[2.02,-1,0],seg:10}).cyl(.27,.3,.8,`#1c1a1e`,{at:[-2.02,-1,0],seg:10}).box(5,.26,.24,t,{at:[0,2.72,0]}).box(.42,.62,.12,`#1c1a1e`,{at:[0,3.02,.06]}).box(.3,.5,.16,`#ffd45a`,{at:[0,3.02,.06]}).extrude([[-2.9,3.6],[-2.6,3.34],[2.6,3.34],[2.9,3.6],[1.4,3.52],[0,3.5],[-1.4,3.52]],.34,t).extrude([[-3.15,3.88],[-2.9,3.58],[-1.4,3.5],[0,3.48],[1.4,3.5],[2.9,3.58],[3.15,3.88],[1.5,3.7],[0,3.66],[-1.5,3.7]],.46,`#1c1a1e`).geometry(),i=new R,a=new O;m4(e,r,Object.assign(gp.solid.clone(),{emissive:new O(`#ff4a22`),emissiveIntensity:.13,userData:{}}),n.length,(t,r)=>(e.move(i,n[t]),t%9==0&&r.scale.set(1.12,1.08,1.3),i.matrix),{shadow:!0,color:e=>a.setScalar(1-e%3*.12)}),e.add($(s2(e.track,e.s0-1,e.s1+1,[[-2.5,-1.2],[2.5,-1.2]],{closed:!1,step:1,color:`#c9c2b4`}),i2(`tile`,`#a59e92`,`#5a5650`,5,{near:.15,side:2,extra:`alb*=.62;`}))).receiveShadow=!0;let o=o6(e.s0+2.4,e.s1-1,e.by(6,4.8));m4(e,new Z().sphere(.27,`#ffcf8a`,{s:[1,1.25,1],glow:1.9,seg:10}).cyl(.14,.14,.09,`#1c1a1e`,{at:[0,.34,0],glow:1,seg:8}).cyl(.14,.14,.09,`#1c1a1e`,{at:[0,-.34,0],glow:1,seg:8}).geometry(),gp.glow,o.length*2,(t,n)=>(e.move(i,o[t>>1]),n.position.set((t%2?1:-1)*1.62,2.28,0),i.matrix));let s=new X({n:o.length*2,static:!0,glow:.55,init:(t,n)=>{e.pt(o[t>>1],(t%2?1:-1)*1.62,2.28,0,n.p),n.c.set(`#ffb060`),n.size=1.1}});e.add(s.mesh);let c=new X({n:e.by(40,100,160),shape:`petal`,sway:.7,init:(t,n)=>{let r=e.r(-5,5);e.pt(e.r(e.s0,e.s1),r,e.r(2,5),0,n.p),n.v.set(e.r(-.4,.4),-e.r(.7,1.3),e.r(-.4,.4)),n.c.set([`#ff7a2a`,`#e8331f`,`#ffb52e`][t%3]),n.life=e.r(3,5),n.delay=e.r(0,9),n.size=e.r(.07,.13),n.spin=e.r(1.5,4)}});e.add(c.mesh);for(let t of[-1,1]){let n=e.at(Math.max(0,e.s0-3)),r=new Z().box(1.1,1.1,1.1,`#8f8a80`,{at:[0,-.75,0]}).box(1.3,.2,1.3,`#a8a296`,{at:[0,-.15,0]}).raw(Q([{at:[0,0,.5],w:.36,h:.3},{at:[0,.5,.35],w:.36,h:.36},{at:[0,1.05,.05],w:.25,h:.27},{at:[0,1.45,.02],w:.2,h:.2}],{color:`#f6f2ea`,up:[0,0,1],seg:10})).raw(Q([{at:[0,1.55,-.18],w:.22,h:.24},{at:[0,1.6,.12],w:.27,h:.26},{at:[0,1.5,.42],w:.13,h:.11},{at:[0,1.46,.62],w:.05,h:.05}],{color:`#fffaf0`,seg:10})).cone(.12,.38,`#fffaf0`,{at:[.17,1.96,0],seg:4}).cone(.12,.38,`#fffaf0`,{at:[-.17,1.96,0],seg:4}).box(.03,.05,.14,`#e2401f`,{at:[.2,1.62,.3],glow:1.8,rot:[0,25,20]}).box(.03,.05,.14,`#e2401f`,{at:[-.2,1.62,.3],glow:1.8,rot:[0,-25,-20]}).torus(.24,.07,`#e2401f`,{at:[0,1.2,.04],rot:[80,0,0],seg:12}).raw(Q([{at:[0,.1,-.3],w:.14,h:.14},{at:[.1,.7,-.75],w:.26,h:.26},{at:[.05,1.5,-.6],w:.2,h:.2},{at:[0,1.95,-.45],w:.03,h:.03}],{color:`#f6f2ea`,seg:8,up:[0,0,1]})).done();r.position.set(t*3.1,0,0),r.rotation.y=-t*.35,r.scale.setScalar(1.25),n.add(r)}e.on(t=>{e.cue(t,`bell`,e.s0,.6)&&t.fx.sound(`bell`,{rate:.7})}),_6(e,{dark:.32,echo:.35,sound:`whoosh`,mid:[[`chime`,.6]]})},t_flower:e=>{let t=e.p.color??6,n=m6(3.2,-1.2,1.4,14,3.1),r=new Z;for(let t of o6(e.s0,e.s1,3.4))r.raw(s2(e.track,t,t+.16,n.map(([e,t])=>[e*1.02,t]),{closed:!1,step:.16,color:`#f3efe6`,inward:!0}),`solid`).raw(s2(e.track,t,t+.16,g6(n,.12),{closed:!1,step:.16,color:`#ffffff`}),`solid`);g3(e,r,[2,5,8,11,14].map(e=>({p:c2(.045,4,n[e][0]*1.02,n[e][1]+.05),c:`#8a6a4a`,b:`solid`,step:1.5}))),e.add(r.done());let i=new R,a=new O,o=[0,.35,.6].map(e=>new O(t===9?`#b98cff`:t4(t)).lerp(new O(`#ffffff`),e)),s=new Z;for(let t=0;t<7;t++)s.raw(Q([{at:[e.r(-.4,.4),0,e.r(-.4,.4)],w:.05,h:.02},{at:[e.r(-.5,.5),e.r(-.1,.1),e.r(-.5,.5)],w:.22,h:.03},{at:[e.r(-.8,.8),e.r(-.35,.1),e.r(-.8,.8)],w:.02,h:.02}],{color:t%2?`#5fae3f`:`#7ec850`,seg:4,sub:1,caps:!1}),`solid`);let c=Math.round(e.len*e.by(3,6,9));m4(e,s.geometry(),gy(gp.solid,.05),c,(t,n)=>{let r=e.r(.05,.95)*Math.PI;return e.move(i,e.r(e.s0,e.s1)),n.position.set(Math.cos(r)*3.35,1.5+Math.sin(r)*3.2,0),n.rotation.set(e.r(0,6),e.r(0,6),e.r(0,6)),n.scale.setScalar(e.r(.8,1.6)),i.matrix},{shadow:!0,color:(t,n)=>n.setScalar(e.r(.75,1.1))});let l=new Z;for(let e=0;e<22;e++){let t=e/22,n=e*2.4,r=.2*(1-t)+.03;l.add(new nr(.125*(1.05-t*.6)),`#`+a.setRGB(1,1,1).multiplyScalar(.72+.28*t).getHexString(),{at:[Math.cos(n)*r,-t*1.35,Math.sin(n)*r],rot:[n*40,n*60,0],s:[1,.75,1]})}l.rod([0,.2,0],[0,-1.2,0],.02,`#7ea35a`,{seg:3});let u=Math.round(e.len*e.by(3,6.5,10)),d=new ii({vertexColors:!0,roughness:.8,flatShading:!0,emissive:`#`+o[1].getHexString(),emissiveIntensity:.22});m4(e,l.geometry(),gy(d,.09),u,(t,n)=>{let r=e.r(-3,3),a=1.4+3.1*Math.sqrt(Math.max(0,1-(r/3.25)**2));e.move(i,e.r(e.s0,e.s1)),n.position.set(r,a,0);let o=Math.abs(r)<1.35?(a-2.55)/1.35:(a+.1)/1.35;return n.scale.set(e.r(.8,1.25),Math.max(.5,Math.min(o,e.r(.7,1.7))),e.r(.8,1.25)),n.rotation.y=e.r(0,6),i.matrix},{color:(e,n)=>{t===9?e4(9,e*.037,n).lerp(new O(`#fff`),.35):n.copy(o[e%3])}});let f=new X({n:e.by(60,150,240),shape:`petal`,sway:.6,init:(n,r)=>{e.pt(e.r(e.s0,e.s1),e.r(-3,3),e.r(1,4),0,r.p),r.v.set(e.r(-.3,.3),-e.r(.5,1),e.r(-.3,.3)),r.c.copy(o[n%3]),t===9&&e4(9,n*.07,r.c),r.life=e.r(3,5),r.delay=e.r(0,9),r.size=e.r(.04,.08),r.spin=e.r(1.5,4)}}),p=new X({n:e.by(20,50),glow:.9,sway:.4,init:(t,n)=>{e.pt(e.r(e.s0,e.s1),e.r(-2.6,2.6),e.r(-.5,3.6),0,n.p),n.c.set(`#fff0c0`),n.life=e.r(2,4),n.delay=e.r(0,9),n.size=e.r(.03,.1)}});e.add(f.mesh),e.add(p.mesh);let m=new Z;for(let t=0;t<9;t++)m.ball(e.r(.09,.15),t%2?`#ffffff`:`#`+o[1].getHexString(),{at:[e.r(-.35,.35),e.r(0,.35),e.r(-.7,.7)],detail:0});m.ball(.5,`#4f9a3a`,{s:[.9,.5,1.6],at:[0,-.1,0]}),g4(e,m.geometry(),gp.solid,1.5,(t,n)=>{n.position.set((t%2?1:-1)*2.75,-1.05,e.r(-.3,.3))},{per:2}),_6(e,{dark:.15,echo:.2,sound:`chime`})},t_candy:e=>{let t=c2(3.5,26,0,1.15),n=o6(e.s0+4,e.s1-1,8),r=nb(e,n,()=>[0,3.2],e=>[`#fff0d8`,`#ffd0ea`,`#d8f4ff`][e%3],11,.8);eb(e,{inner:t,wall:[`plain`,`#ffffff`,`#ffffff`],lamps:r,ambient:`#6a5a66`,closed:!0,near:.25,extra:`float st=sin(vUv.x*6.283*6.+vUv.y*1.1), wd=fwidth(vUv.x*6.283*6.+vUv.y*1.1); float seg=floor(vUv.y/16.); vec3 c1=mod(seg,3.)<.5?vec3(1.,.28,.48):mod(seg,3.)<1.5?vec3(.18,.72,.78):vec3(1.,.62,.16); alb=mix(vec3(1.,.93,.88),c1,smoothstep(-wd,wd,st));`}),tb(e,t,{color:`#f7b9d2`,d:.7,rough:.5,face:`#c98a52`});let i=[`#ff7fb0`,`#7a4326`,`#fff3e0`,`#7fd8c8`],a=new R,o=[],s=new _n,c=new Z;[e.s0,...n.filter((e,t)=>t%2==0),e.s1].forEach((t,n,r)=>{e.move(a,t);let l=n===0||n===r.length-1,u=l?3.95:2.95,d=l?.85:.36,f=i[n%4],p=new Z().torus(u,d,`#dca25e`,{at:[0,1.15,0],seg:40,tubeSeg:12,smooth:!0}).torus(u,d*1.06,f,{at:[0,1.15,n===r.length-1?-d*.24:d*.24],seg:40,tubeSeg:12,s:[1,1,.9],smooth:!0});c.raw(p.geometry().clone().applyMatrix4(a.matrix));for(let t=0;t<(l?90:40);t++){let i=e.r(0,I),c=e.r(-1.1,1.1),f=n===r.length-1?-1:1;s.position.set(Math.cos(i)*(u+Math.sin(c)*d),1.15+Math.sin(i)*(u+Math.sin(c)*d),f*(Math.cos(c)*d*.98+d*.22)),s.rotation.set(0,0,e.r(0,3)),s.scale.setScalar(l?1.5:.9),s.updateMatrix(),o.push({m:new ni().multiplyMatrices(a.matrix,s.matrix),c:[`#ff3b5c`,`#ffd21f`,`#2fc7ff`,`#ffffff`,`#6fe06a`][t%5]})}});let l=$(c.geometry(),new ii({vertexColors:!0,roughness:.35,emissive:`#6a3a30`,emissiveIntensity:.25}));l.castShadow=!0,e.add(l),m4(e,new Z().cyl(.045,.045,.26,`#ffffff`,{seg:6}).geometry(),new ii({vertexColors:!0,roughness:.4,emissive:`#444`,emissiveIntensity:.5}),o.length,(e,t)=>{o[e].m.decompose(t.position,t.quaternion,t.scale)},{color:(e,t)=>t.set(o[e].c)});let u=(e,t)=>{let n=new Z().cyl(.05,.05,1.7,`#ffffff`,{at:[0,.2,0],seg:6}).cyl(.62,.62,.2,e,{at:[0,1.4,0],rot:[90,0,0],seg:22});for(let e=0;e<26;e++){let r=e/26,i=r*I*2.4,a=.06+r*.5;n.box(.13,.11,.24,t,{at:[Math.cos(i)*a,1.4+Math.sin(i)*a,0],rot:[0,0,i*180/Math.PI+80]})}return n},d=new Z;for(let e=0;e<16;e++){let t=e/15,n=t<.62?t*2.9:1.8+Math.sin((t-.62)/.38*Math.PI)*.42,r=t<.62?0:.42-Math.cos((t-.62)/.38*Math.PI)*.42;d.sphere(.13,e%2?`#ff3b4d`:`#ffffff`,{at:[r,n-.6,0],seg:8,smooth:!0})}let f=new ii({vertexColors:!0,roughness:.3,emissive:`#5a4048`,emissiveIntensity:.6,flatShading:!0}),p=[[u(`#ff5fa2`,`#ffffff`),0,8],[u(`#37c8d8`,`#fff6b0`),4,8],[d,2,4],[new Z().dome(.42,`#9b5cff`).dome(.36,`#ffb52e`,{at:[.1,0,.8]}).dome(.4,`#53d06a`,{at:[0,0,-.8]}),0,4]];for(let[t,n,r]of p)g4(e,t.geometry(),f,r,(e,t)=>{let n=e%2?1:-1;t.position.set(n*2.3,-.75,0),t.rotation.y=n*-.3},{a:e.s0+1.5+n,per:r>4?1:2});e.add($(m3(s2(e.track,e.s0,e.s1,[[-2.6,-.85],[2.6,-.85]],{closed:!1,step:1,color:`#ffffff`}),r,`#6a5a66`),i2(`tile`,`#c98a52`,`#8a5630`,5.2,{side:2,near:.2}))),_6(e,{dark:.45,echo:.4,sound:`pop`,mid:[[`chime`,.5]]})},t_pipe:e=>{let t=t4(e.p.color??3,.3),n=c2(3.2,24,0,1.1),r=o6(e.s0+3,e.s1-1,8),i=e=>[(e%2?1:-1)*2.1,3],a=nb(e,r,i,e=>e%3==2?`#ff5030`:`#ffe0a8`,9,1.05);eb(e,{inner:n,wall:[`panel`,`#8a93a3`,`#6d7686`],lamps:a,ambient:`#14161c`,closed:!0,near:.4,extra:`float bx=abs(vUv.x-.5), bw=fwidth(vUv.x)*1.5+.001; float bd=smoothstep(.0,bw,bx-.43)*smoothstep(.0,bw,.455-bx); alb=mix(alb,uBd,bd*.9);`,u:{uBd:{value:new O(t)}}}),tb(e,n,{color:t,d:.35,face:`#c4cad8`,pat:[`panel`,r4(t,-.3)]});let o=(e,t,n)=>{for(let r=0;r<20;r++){let i=r/20*I;n.cyl(.09,.09,.12,`#4b5262`,{at:[Math.cos(i)*e,1.1+Math.sin(i)*e,t],rot:[90,0,0],seg:6})}return n};g4(e,new Z(`metal`).torus(3.7,.3,`#d9dee9`,{at:[0,1.1,0],seg:32,tubeSeg:6,s:[1,1,.8]}).geometry(),dy,9,void 0,{shadow:!0});for(let n of[e.s0,e.s1]){let r=n===e.s0?.4:-.4;e.at(n).add(o(3.62,r*1.2,new Z(`metal`).torus(3.62,.42,t,{at:[0,1.1,0],seg:36,tubeSeg:8})).done())}let s=new Z;g3(e,s,[[2.85,.2,.2,t],[2.7,-.4,.13,`#c65a2a`],[-2.85,.4,.24,`#b9c0ce`],[-2.72,-.35,.12,`#d9a842`],[1,3.95,.16,`#c65a2a`],[-1.1,3.9,.2,t]].map(([e,t,n,r])=>({p:c2(n,8,e,t),c:r,flat:!1,b:`solid`,step:1}))),e.add($(m3(s.geometry(),a,`#20232c`),uy)),e.add($(m3(n6(o6(e.s0+1,e.s1-.6,4).map(t=>s2(e.track,t,t+.4,c2(3.08,24,0,1.1),{step:.4,inward:!0,color:`#aab2c2`}))),a,`#1c1f27`),uy));let c=new Z;c.torus(.36,.06,`#ff3b30`,{rot:[0,90,0],glow:1,seg:16}).rod([0,-.36,0],[0,.36,0],.035,`#ff3b30`,{glow:1}).rod([0,0,-.36],[0,0,.36],.035,`#ff3b30`,{glow:1}).cyl(.05,.05,.3,`#8a93a3`,{rot:[0,0,90],at:[.15,0,0],glow:1}),g4(e,c.geometry(),uy,8,(e,t)=>{let n=e%2?1:-1;t.position.set(n*2.42,.3,0),n<0&&(t.rotation.y=Math.PI)},{a:e.s0+5,color:(e,t)=>t.setScalar(.6)}),g4(e,new Z().dome(.2,`#ffffff`,{rot:[180,0,0],glow:2.2}).torus(.22,.04,`#3a3f4e`,{rot:[90,0,0],glow:1}).geometry(),gp.glow,8,(e,t)=>{let[n,r]=i(e);t.position.set(n,r+.3,0)},{a:e.s0+3,b:e.s1-1,color:(e,t)=>t.set(e%3==2?`#ff5030`:`#ffe6b8`)});let l=r.map((t,n)=>{let r=n%2?-1:1,i=new X({n:e.by(9,18),shape:`smoke`,loop:!1,drag:2.4,alpha:.42,init:(n,i)=>{e.pt(t+2,r*2.7,-.3,0,i.p),e.dir(t+2,-r*e.r(1.5,5),e.r(4,9),e.r(-2,2),i.v),i.c.setScalar(.62),i.life=e.r(.6,1.3),i.delay=e.r(0,.35),i.size=.25,i.grow=6,i.spin=e.r(-1.5,1.5)}});return e.add(i.mesh),i});e.on(t=>{l.forEach((n,i)=>{let a=r[i]+2;e.cue(t,`j`+i,a,.7)&&(n.fire(),t.fx.sound(`steam`,{gain:.6,rate:e.r(.9,1.2)})),!t.riding&&Math.floor(t.time*.5+i*.31)!==Math.floor((t.time-t.dt)*.5+i*.31)&&n.fire()})}),e.onReset(()=>l.forEach(e=>e.clear())),_6(e,{dark:.93,echo:1,sound:`clank`})},t_kaleido:e=>{let t=c2(3.8,36,0,1.1),n=Y({frag:`
    vec2 q=vec2(vUv.x*8.,vUv.y*.34); q=abs(fract(q)*2.-1.); if(q.y>q.x) q=q.yx; float T=uTime*.55; vec2 r=q*2.6;
    r+=.35*sin(r.yx*2.3+vec2(T,-T*.8)); float v=sin(r.x*2.1+T)+sin(r.y*2.7-T*1.2)+sin((r.x+r.y)*1.6+T*.6)+cos(length(r-vec2(1.,.4))*3.2-T*1.5);
    float w=v*1.7, id=floor(w), f=fract(w), aw=min(.35,fwidth(w)*1.2); float ed=smoothstep(0.,aw+.03,f)*smoothstep(1.,1.-aw-.03,f);
    vec3 c=hsl(fract(id*.137+vUv.y*.011+uTime*.05),.95,.5); vec3 c2=hsl(fract(id*.137+.32+vUv.y*.011),1.,.62); c=mix(c,c2,smoothstep(.2,.9,q.x*q.y+.4*sin(f*6.283)));
    float fac=.75+.5*smoothstep(0.,1.,f); float se=min(min(1.-q.x,q.y),(q.x-q.y)*.7); float sw=fwidth(q.x)*1.2+.006; float mir=smoothstep(sw,0.,se);
    c=mix(vec3(.5,.22,.42),c,smoothstep(.1,.03,fwidth(vUv.y))); col=c*c*fac*.95*ed+vec3(1.,.72,.3)*(1.-ed)*.3; col=mix(col,vec3(1.,.85,.6)*.95,mir*.45);`});e.add($(s2(e.track,e.s0,e.s1,t,{step:1,inward:!0}),n));let r=Y({frag:`float u=vUv.x*16., v=vUv.y*.4; vec2 f=abs(fract(vec2(u+v,u-v))-.5); float e=smoothstep(.44,.48,max(f.x,f.y)); vec3 c=hsl(h2(floor(vec2(u+v,u-v))),.75,.6); col=mix(c,vec3(1.,.86,.45),e)*(.5+.55*max(0.,vN.y*.7+.35));`});e.add($(s2(e.track,e.s0,e.s1,g6(t,.4,1.1),{step:1.5}),r));for(let t of[e.s0,e.s1]){let n=new Z(`metal`).torus(4.05,.36,`#ffd45a`,{at:[0,1.1,0],seg:6,tubeSeg:6});for(let e=0;e<12;e++){let t=e/12*I;n.ball(.4,t4(9,e/12),{at:[Math.cos(t)*4.55,1.1+Math.sin(t)*4.55,0],detail:0,glow:1.5,s:[1,1,.6]})}e.at(t).add(n.done())}_6(e,{dark:.95,echo:.5,sound:`magic`})},t_dark:e=>{let t=c2(3.4,14,0,1.15);eb(e,{inner:t,wall:[`rock`,`#1a1a22`,`#0c0c12`],lamps:[],ambient:`#030305`,rough:1.4,closed:!0,near:.12}),tb(e,t,{color:`#4a4658`,d:.9,rough:1.4,face:`#17151f`,pat:[`rock`,`#2a2734`]});let n=[`#ffcf2e`,`#ff3b24`,`#8dff5a`,`#ffcf2e`,`#c9f2ff`],r=Math.round(e.len/e.by(3.2,2,1.6)),i=new R,a={uHead:{value:new L},uRide:{value:0}},o=Y({u:a,vc:!0,blend:!0,side:2,vert:`vec3 ic=instanceMatrix[3].xyz; float ph=fract(ic.x*3.7+ic.z*2.3+ic.y); float d=distance(ic,uHead); float op=mix(.8,smoothstep(26.,17.,d),uRide)*(1.-smoothstep(.93,.97,fract(uTime*.35+ph))*smoothstep(1.,.97,fract(uTime*.35+ph))); p.y*=max(.02,op); vC*=mix(.25,1.,op);`,frag:`vec2 q=vUv*2.-1.; float l=smoothstep(1.,.86,length(q*vec2(1.,1.35+.5*q.x*0.))); float r=length(q); float pu=smoothstep(.2,.14,length(q*vec2(1.6,.55))); a=l; col=vC*(1.-pu)*(1.5-.8*r);`}),s=m4(e,n6([-.3,.3].map(e=>{let t=new g(.42,.42);t.rotateZ(e>0?-.35:.35),t.translate(e,0,0);let n=new Float32Array(12).fill(1);return t.setAttribute(`color`,new ue(n,3)),t})),o,r,(t,n)=>{let a=e.r(-.25,Math.PI+.25),o=e.r(2.35,3);return e.move(i,e.s0+4+t/r*(e.len-5)+e.r(-1,1)),n.position.set(Math.cos(a)*o,1.15+Math.sin(a)*o,0),n.rotation.set(0,-Math.cos(a)*.5,e.r(-.3,.3)),n.scale.setScalar(e.r(.45,1.25)),i.matrix},{color:(e,t)=>t.set(n[e%5])});s.renderOrder=7;let c=e.s0+e.len*.82,l=e.at(c),u=new R;u.position.set(0,2.1,0),l.add(u);let d=Y({u:{uO:{value:0}},add:!0,occ:.2,side:2,frag:`vec2 q=(vUv-.5)*vec2(8.,5.); vec2 e=vec2(abs(q.x)-1.5,q.y-.75-abs(q.x)*.18+.2); float ey=smoothstep(.62,.5,length(e*vec2(.8,1.5/max(.05,uO)))); float pu=smoothstep(.16,.1,length(e*vec2(2.4,.7)));
    float my=q.y+1.1-q.x*q.x*.085; float h=.52*uO*smoothstep(3.1,1.6,abs(q.x)); float zz=abs(fract(q.x*1.35)-.5)*2.; float mo=smoothstep(.03,.0,abs(my)-h)*smoothstep(.1,.2,abs(abs(my)-h*zz*.95)); col=vec3(1.,.09,.03)*(ey*(1.-pu)*2.6+mo*1.5)*uO; a=1.;`});u.add($(new g(8,5),d,9));for(let t of[e.s0,e.s1]){let n=new Z,r=t===e.s0?.3:-.3;for(let e=0;e<13;e++){let t=e/12*Math.PI;n.cone(.42,1.3,`#15131c`,{at:[Math.cos(t)*3.2,1.15+Math.sin(t)*3.3,r],rot:[0,0,t*180/Math.PI+90],seg:5})}e.at(t).add(n.done())}e.at(e.s1-.8).add($(new ne(4,24).translate(0,1.15,0),new en({color:`#020203`,fog:!1,side:2})));let f=0;e.on(t=>{a.uHead.value.copy(t.head),a.uRide.value=+!!t.riding;let n=e.tta(t,c);if(d.uniforms.uO.value=t.riding?r3(n,1.5,1.1)*r3(n,.12,.3):.75+.15*Math.sin(t.time*2),t.riding&&t.rider>e.s0+4&&t.rider<e.s1){let n=Math.floor(t.time*(1.3+(t.rider-e.s0)/e.len)%1e6);n!==f&&(f=n,t.fx.sound(`heartbeat`,{gain:.9}))}e.cue(t,`gh`,e.s0+e.len*.4)&&t.fx.sound(`ghost`,{gain:.6}),e.cue(t,`fc`,c,1.4)&&t.fx.sound(`roar`,{gain:.8,rate:.7}),e.cue(t,`hit`,c,.25)&&t.fx.shake(.7,.4)}),_6(e,{dark:1,echo:1,sound:`ghost`})},t_server:e=>{let t=e4(e.p.color??3,.35),n=[[3.1,-1.1],[3.5,.6],[3.4,2.6],[2.4,4],[-2.4,4],[-3.4,2.6],[-3.5,.6],[-3.1,-1.1]],r=h6(n),i={uCol:{value:t},uPer:{value:r},uRb:{value:+(e.p.color===9)}};e.add($(s2(e.track,e.s0,e.s1,n,{step:1.5,inward:!0,closed:!1}),Y({u:i,side:2,frag:`
    vec2 m=vec2(vUv.x*uPer,vUv.y); vec2 cs=vec2(.3,.3); vec2 q=vec2(m.y,-abs(m.x-uPer*.5)); vec2 id=floor(q/cs), f=fract(q/cs); float h=h1(id.x*1.37+3.);
    float sp=2.5+5.*h, L=9.+14.*h1(id.x*2.9); float tr=fract((id.y+uTime*sp)/L+h*7.); float b=pow(tr,2.6); float head=smoothstep(1.-1.6/L,1.,tr);
    float ch=floor(uTime*(1.+3.*h2(id))+h2(id)*50.); vec2 g5=floor(f*vec2(6.,7.)); float inb=step(.5,g5.x)*step(g5.x,4.5)*step(.5,g5.y)*step(g5.y,5.5); float bit=step(.48,h2(vec2(g5.x*1.3+ch*.17+id.x,g5.y*1.7+id.y+ch)))*inb;
    float det=smoothstep(.12,.03,max(fwidth(q.x),fwidth(q.y))); bit=mix(.38,bit,det); vec3 c=uRb>.5?hsl(fract(id.x*.03+vUv.y*.01),1.,.55):uCol; col=vec3(.002,.006,.008)+c*bit*b*${1.3.toFixed(2)}+mix(c,vec3(1.),.65)*bit*head*1.8;`})));let a=Y({u:i,side:2,frag:`vec2 m=vec2((vUv.x-.5)*6.4,vUv.y); vec2 f=abs(fract(m/.8)-.5); float l=smoothstep(.45,.5,max(f.x,f.y)); vec2 id=floor(m/.8); float pk=step(.93,h2(id+floor(uTime*2.))); vec3 c=uRb>.5?hsl(fract(vUv.y*.01),1.,.55):uCol; col=vec3(.002,.006,.01)+c*(l*.55*smoothstep(.4,.1,fwidth(m.y))+pk*.4)+c*.03;`});e.add($(s2(e.track,e.s0,e.s1,[[-3.1,-1.1],[3.1,-1.1]],{closed:!1,step:1.5}),a)),tb(e,n,{color:`#4d5878`,d:.4,face:`#3a4462`,pat:[`panel`,`#38415c`]});let o=Y({u:i,frag:`vec2 q=vUv*vec2(14.,26.); vec2 id=floor(q), f=fract(q)-.5; float seed=floor(vW.x*.7+vW.z*.7); float on=step(.55,h2(id+seed+floor(uTime*(1.+4.*h2(id))))); vec3 c=h2(id*1.3+seed)>.86?vec3(1.,.35,.1):uCol; float r=step(fract(vUv.y*8.),.08); col=vec3(.012,.015,.024)*(1.-r)+c*on*step(max(abs(f.x),abs(f.y)*1.4),.28)*1.35;`});g4(e,new ai(.7,2.6,1.5),o,2.6,(e,t)=>{t.position.set((e%2?1:-1)*2.75,.25,0)},{a:e.s0+1.2,b:e.s1-1,per:2});let s=n2(t,{mode:`chase`,pitch:26,speed:1.3,base:.5,gain:1.6,rainbow:e.p.color===9?.02:0});e.add($(_3(e,o6(e.s0+.2,e.s1-.4,7.8),n.map(([e,t])=>[e*.965,t>3?t-.12:t]),.13),s));let c=new X({n:e.by(30,70,110),shape:`streak`,len:.07,glow:2.2,init:(n,r)=>{let i=n%2?1:-1,a=e.r(e.s0,e.s1);e.pt(a,i*e.r(1.6,3),e.r(1.8,3.6),0,r.p),e.dir(a,0,0,n%3?-30:34,r.v),r.c.copy(t).lerp(new O(`#fff`),.3),r.life=e.r(.4,.8),r.delay=e.r(0,9),r.size=.03}});e.add(c.mesh);for(let r of[e.s0,e.s1]){let i=new Z(`metal`),a=r===e.s0?.3:-.3;i.tube(n.map(([e,t])=>[e*1.08,t*1.05,a]),.12,`#`+t.getHexString(),{glow:2.4,seg:40}),e.at(r).add(i.done())}_6(e,{dark:.97,echo:.5,sound:`robot`})}},pb=(e,t,n=0)=>!e.riding&&e.dt>0&&Math.floor((e.time+n)/t)!==Math.floor((e.time+n-e.dt)/t),mb=e=>{let t=Math.max(2.4,3.1*e.size),n=new R;n.position.y=1.1;let r=e.at(e.s0);r.add(n);let i=new Z(`metal`).torus(t,.17,`#5a4038`,{seg:48,tubeSeg:8}).torus(t-.02,.09,`#ff7a1e`,{seg:48,tubeSeg:5,glow:2.6}),a=Math.round(t*6);for(let e=0;e<a;e++){let n=e/a*I;i.cyl(.09,.13,.34,`#8d7b72`,{at:[Math.cos(n)*(t+.24),Math.sin(n)*(t+.24),0],rot:[0,0,n*180/Math.PI-90],seg:6})}n.add(i.done());let s=new Z(`metal`);for(let e of[-1,1])s.rod([e*t*.86,1.1-t*.62,0],[e*.35,-.75,0],.09,`#5a4038`).rod([e*t*.4,1.1-t*.95,0],[0,-.7,0],.09,`#5a4038`);r.add(s.done());let c=_y({rep:Math.round(t*8),speed:1.15,gain:.8});n.add($(function(e,t){let n=[],r=[],i=[],a=e=>{let t=n.length/3;for(let t=0;t<=72;t++)for(let i of[0,.5,1])n.push(...e(t/72*I,i)),r.push(t/72,i);for(let e=0;e<72;e++)for(let n=0;n<2;n++){let r=t+e*3+n;i.push(r,r+1,r+3,r+1,r+4,r+3)}};a((n,r)=>[Math.cos(n)*(e+r*t),Math.sin(n)*(e+r*t),.05*r]),a((n,r)=>[Math.cos(n)*(e+r*t*.72),Math.sin(n)*(e+r*t*.72),r*t*.7]),a((n,r)=>[Math.cos(n)*(e+r*t*.72),Math.sin(n)*(e+r*t*.72),-r*t*.7]),a((n,r)=>[Math.cos(n)*(e-r*t*.24),Math.sin(n)*(e-r*t*.24),0]);let s=new o;return s.setAttribute(`position`,new st(n,3)),s.setAttribute(`uv`,new st(r,2)),s.setAttribute(`normal`,new st(new Float32Array(n.length),3)),s.setIndex(i),s}(t,2.4*Math.sqrt(e.size)),c,9));let l=new X({n:e.by(40,90,150),glow:3,sway:.4,init:(n,r)=>{let i=e.r(0,I);e.pt(e.s0,Math.cos(i)*t,1.1+Math.sin(i)*t,e.r(-.5,.5),r.p),e.dir(e.s0,Math.cos(i)*1.2,Math.sin(i)*1.2+1.4,e.r(-.6,.6),r.v),r.c.set(e.rnd()<.5?`#ff9a3a`:`#ffd27a`),r.life=e.r(.8,2),r.delay=e.r(0,9),r.size=e.r(.03,.08)}});e.add(l.mesh),e.on(t=>{let n=e.tta(t);c.u.uK.value=t.riding?.75+.35*n3(n,1.4,.1,-.5):.85+.1*Math.sin(t.time*2),e.cue(t,`a`,e.s0,.6)&&t.fx.sound(`fire`,{at:e.pt(e.s0,0,1)}),e.cue(t,`b`,e.s0,.02)&&(t.fx.sound(`whoosh`),t.fx.flash(`#ff6a1a`,.28,.25),t.fx.tint(`#ff6a1a`,.22,.6),t.fx.shake(.2,.3),t.fx.burst(e.pt(e.s0,0,1),{count:50,colors:[`#ff9a3a`,`#ffd27a`],size:.07,speed:7,up:2,life:.9,glow:2,gravity:-1,vel:e.dir(e.s0,0,0,-t.v*.6)}))})},hb=e=>{let t=e.p.color??4,n=Math.max(2.3,2.9*e.size),r=e.at(e.s0),i=new R;i.position.y=1.1,r.add(i);let a=Y({u:{uCol:{value:e4(t===9?4:t)},uRb:{value:+(t===9)},uK:{value:1}},frag:`vec3 c=uRb>.5?hsl(fract(vUv.x-uTime*.25),1.,.55):uCol; float w=pow(.5+.5*cos((vUv.x*3.-uTime*.7)*6.283),6.); col=c*(1.1+.9*w)*uK+w*.2;`});i.add($(new nt(n,.13,8,64),a)),i.add($(new nt(n+.42,.055,6,64),a));let o=new Z(`metal`).torus(n+.2,.12,`#3a3f5c`,{at:[0,0,-.16],seg:48,tubeSeg:6});for(let e=0;e<8;e++){let t=e/8*I+I/16;o.box(.75,.2,.34,`#4b5278`,{at:[Math.cos(t)*(n+.22),Math.sin(t)*(n+.22),-.2],rot:[0,0,t*180/Math.PI]})}o.rod([-n*.55,-n*.88,-.16],[-.2,-1.75,-.16],.07,`#4b5278`).rod([n*.55,-n*.88,-.16],[.2,-1.75,-.16],.07,`#4b5278`),i.add(o.done());let s=$(new u(n*.72,n*1.45,64,1),Y({add:!0,occ:.15,side:2,u:{uCol:{value:e4(t===9?4:t)},uRb:{value:+(t===9)}},frag:`float R=length(vUv-.5)*2.*1.45; float d=abs(R-1.); vec3 c=uRb>.5?hsl(fract(atan(vUv.y-.5,vUv.x-.5)/6.283-uTime*.25),1.,.55):uCol; col=c*pow(max(0.,1.-d*2.6),3.)*.55;`}),7);i.add(s);let c=$(new u(n*.94,n*1.06,64),Y({add:!0,side:2,u:{uCol:{value:e4(t===9?4:t)},uK:{value:0}},frag:`col=(uCol+.3)*uK*1.6;`}),8);i.add(c);let l=9;e.on(n=>{a.uniforms.uK.value=1+(n.riding?1.1*n3(e.tta(n),.6,0,-.4):.15*Math.sin(n.time*2.2)),l+=n.dt,c.material.uniforms.uK.value=Math.max(0,1-l*2.2),c.visible=l<.5,c.scale.setScalar(1+l*2.6),e.cue(n,`p`,e.s0)&&(l=0,n.fx.sound(`chime`,{rate:.9+e.rnd()*.5,gain:.7}),n.fx.flash(`#`+e4(t,.5).getHexString(),.14,.2))})},gb=e=>{let t={uK:{value:0}},n=new Z;g3(e,n,[{p:[[-5.6,-1.3],[-5.6,-.5],[-5.2,-.5],[-5.2,-1.3]],c:`#e9eef5`,b:`solid`},{p:[[5.2,-1.3],[5.2,-.5],[5.6,-.5],[5.6,-1.3]],c:`#e9eef5`,b:`solid`},{p:[[-5.6,-1.45],[5.6,-1.45],[5.6,-1.25],[-5.6,-1.25]],c:`#2c86b8`,b:`solid`}]),e.add(n.done());for(let t of[e.s0,e.s1]){let n=new Z().box(11.2,.95,.4,`#e9eef5`,{at:[0,-.98,0]});e.at(t).add(n.done())}let r=Y({side:2,frag:`vec2 m=vec2(vUv.x*10.4,vUv.y); float n=vn(m*1.1+uTime*.7)+vn(m*2.1-uTime*.9); float w=pow(1.-abs(n-1.),7.); col=mix(vec3(.02,.3,.5),vec3(.1,.62,.78),n*.5)+w*vec3(.55,.8,.85);`});e.add($(s2(e.track,e.s0,e.s1,[[-5.2,-.72],[5.2,-.72]],{closed:!1,step:1.5}),r));let i=[],a=[],s=[];for(let e of[-1,1])for(let t=0;t<=30;t++)for(let n=0;n<=12;n++)if(i.push(e,0,0),a.push(t/30,n/12),t&&n){let e=i.length/3-1;s.push(e,e-1,e-12-1,e-1,e-12-2,e-12-1)}let c=new o;c.setAttribute(`position`,new st(i,3)),c.setAttribute(`uv`,new st(a,2)),c.setAttribute(`normal`,new st(new Float32Array(i.length).fill(.5),3)),c.setIndex(s);let l=Y({u:t,blend:!0,side:2,vert:`float a=uv.x, v=uv.y, e=position.x; float H=uK*5.4*pow(sin(3.1416*pow(a,.62)),1.2)*(.75+.5*vn(vec2(a*9.-uTime*7.,e*3.)));
      float arc=v*(1.25-.45*v*v); p=vec3(e*(1.45+a*1.5+v*v*2.6*uK+.25*vn(vec2(a*14.-uTime*9.,v*3.))),-.7+H*arc,mix(-7.,13.,a));`,frag:`float n=fbm(vec2(vUv.x*16.-uTime*6.,vUv.y*5.-uTime*2.4)); float n2=vn(vec2(vUv.x*70.-uTime*16.,vUv.y*16.-uTime*7.)); float edge=vUv.y+(n-.5)*.9; a=(1.-smoothstep(.55,1.05,edge))*smoothstep(0.,.08,vUv.x)*smoothstep(1.,.7,vUv.x)*(.5+.5*n2)*min(1.,uK*2.5); col=mix(vec3(.25,.68,.86),vec3(1.),smoothstep(.35,.8,n+.45*vUv.y))*(.75+.35*n2);`}),u=e.at(e.s0),d=$(c,l,7);d.frustumCulled=!1,u.add(d);let f=new X({n:e.by(70,170,280),shape:`drop`,grav:-12,follow:!0,alpha:.9,init:(t,n)=>{let r=t%2?1:-1;n.p.set(r*e.r(1.5,3),e.r(-.6,1),e.r(-7,5)),n.v.set(r*e.r(1,4.5),e.r(5,11),e.r(0,6)),n.c.set(t%3?`#ffffff`:`#bfeaff`),n.life=e.r(.7,1.5),n.delay=e.r(0,9),n.size=e.r(.04,.13)}});u.add(f.mesh),e.on(n=>{let r=n.riding&&n.s>e.s0&&n.s<e.s1+6,i=!n.riding;t.uK.value=i3(t.uK.value,r?sn(n.v/20,.35,1.15):i?.55:0,r?9:4,i?1:n.dt),f.u.uAmt.value=Math.min(1,t.uK.value),f.mesh.visible=d.visible=t.uK.value>.03,e.move(u,i?e.s0+e.len*.5:sn(n.rider+3,e.s0,e.s1)),e.cue(n,`in`,e.s0,.05)&&(n.fx.sound(`splash`),n.fx.shake(.5,.5),n.fx.drops(.9),n.fx.burst(e.pt(e.s0+3,0,-.4),{count:90,colors:[`#ffffff`,`#bfeaff`,`#7fd0f0`],size:.12,speed:7,up:8,life:1.3,vel:e.dir(e.s0,0,0,-n.v*.7)})),r&&n.rider>e.s0&&n.rider<e.s1&&(n.fx.drops(.6),n.fx.shake(.12,.1))})},_b=e=>{let t=e.size,n=4.2*Math.max(.8,t),r=6.5*Math.max(.75,t)+1,i=Math.max(-22,e.ground(e.s0)),a=e.at(e.s0,`up`),o=new Z,s={desert:`#b8683d`,snow:`#93a6b8`,candy:`#7a4326`,volcano:`#4b3a3a`}[e.ctx.theme]??`#7f7a6e`,c={desert:`#c98a4f`,snow:`#f4f9ff`,candy:`#ff9fce`,volcano:`#5a4648`}[e.ctx.theme]??`#5fae3f`;for(let a of[-1,1])for(let c=i,l=0;c<r+.5;c+=1.5*Math.max(.8,t),l++)o.ball(1,r4(s,e.r(-.2,.1)),{at:[a*(n+1.5*t+e.r(-.3,.5)),c,e.r(-.5,.5)],s:[1.7*t+.5,1.15*Math.max(.8,t),1.6*t+.5],rot:[e.r(0,90),e.r(0,90),e.r(0,90)],detail:1});for(let i=-3;i<=3;i++)o.ball(1,r4(s,e.r(-.2,.1)),{at:[i/3*(n+1),r+.9+(i%2?.2:0),-.5],s:[1.4*t+.6,.9,1.7],rot:[e.r(-20,20),e.r(0,90),e.r(-20,20)],detail:1}),o.ball(.8,r4(c,e.r(-.15,.1)),{at:[i/3*(n+1.6),r+1.65,-.6+e.r(-.4,.4)],s:[1.3,.6,1.2],detail:1});a.add(o.done());let[l,u]=e.headUp(e.s0),d={uHole:{value:new an(l,u-.3)},uOpen:{value:0}},f=(e,t,a)=>{let o=Y({u:{...d,uTop:{value:r},uLow:{value:i},uWd:{value:n},uSpd:{value:t},uAl:{value:a}},blend:!0,side:2,pars:`varying vec2 vP;`,vert:`vP=position.xy; float dn=(uTop-position.y)/(uTop-uLow); p.z+=sqrt(max(0.,dn))*.9+.12*sin(position.x*3.+uTime*3.);`,frag:`float dn=(uTop-vP.y); float t=sqrt(dn+.6)*5.-uTime*uSpd; float n=fbm(vec2(vP.x*2.6,t*.55)); float s=vn(vec2(vP.x*9.,t*.9)); float s2=vn(vec2(vP.x*23.,t*1.6));
      float w=smoothstep(.28,.75,n*.75+s*.32+s2*.16); float ed=smoothstep(0.,.9,uWd-abs(vP.x)+(n-.5)*.8); float hole=smoothstep(.5,1.9,length((vP-uHole)*vec2(1.,.85))); a=(.42+.58*w)*ed*uAl*mix(1.,hole*.75+.25,.75+.25*uOpen); col=mix(vec3(.22,.6,.78),vec3(1.),w*.85+.12)*(.82+.3*s2); float ft=smoothstep(2.5,0.,vP.y-uLow); col=mix(col,vec3(1.),ft*.7);`}),s=new g(n*2,r-i,12,20);return s.translate(0,(r+i)/2,e),$(s,o,6)};a.add(f(0,7,.92)),e.q>0&&a.add(f(-.55,5.2,.7));let p=new X({n:e.by(12,44,90),shape:`smoke`,alpha:.5,sway:.5,init:(t,r)=>{let a=t%3==0;e.pt(e.s0,e.r(-n,n),0,e.r(-.5,1.2),r.p),a?r.p.y-=.5:r.p.y+=i,e.dir(e.s0,e.r(-1,1),0,e.r(-.6,2.4),r.v),r.v.y=e.r(.6,2),r.c.set(`#eef8fd`),r.life=e.r(1.2,2.6),r.delay=e.r(0,9),r.size=a?.7:1.5,r.grow=2.4,r.spin=e.r(-.5,.5)}});e.add(p.mesh);let m=new X({n:e.by(40,90,150),shape:`drop`,grav:-9,init:(t,n)=>{e.pt(e.s0,e.r(-1.6,1.6),.1,e.r(-.2,.8),n.p),e.dir(e.s0,e.r(-3,3),e.r(1.5,5),e.r(-1,4),n.v),n.c.set(`#f2fbff`),n.life=e.r(.4,1),n.delay=e.r(0,9),n.size=e.r(.03,.09)}});e.add(m.mesh),e.on(t=>{e.cue(t,`a`,e.s0,1.3)&&t.fx.sound(`waterfall`,{at:e.pt(e.s0,0,2)}),t.riding&&Math.abs(e.tta(t))<.08&&t.fx.fog(`#e6f5fb`,.8),e.cue(t,`b`,e.s0)&&(t.fx.sound(`splash`),t.fx.drops(1),t.fx.flash(`#eaf8ff`,.6,.35),t.fx.shake(.45,.5),t.fx.burst(e.pt(e.s0,0,1.5,-1),{count:90,colors:[`#ffffff`,`#cdeefa`],size:.1,speed:6,up:2,life:.9,vel:e.dir(e.s0,0,0,-t.v*.8)}))})},e8=e=>{let t=mr.find(t=>t.id===e.ctx.theme)?.dark?`#8d9aa6`:`#f4f8fb`,n=e.p.d??.7,r=new X({n:Math.round(Math.min(e.len,160)*e.by(.5,1.4,2.2)),shape:`smoke`,sway:1.2,alpha:.36+.4*n,near:[7,17],fin:.3,fout:.3,init:(n,r)=>{e.pt(n%3?e.r(e.s0,e.s1):e.s0+e.r(0,Math.min(14,e.len)),e.r(-7,7),e.r(-2,3.5),0,r.p),r.v.set(e.r(-.5,.5),e.r(0,.25),e.r(-.5,.5)),r.c.set(t).multiplyScalar(e.r(.88,1)),r.life=e.r(5,9),r.delay=e.r(0,30),r.size=e.r(1.8,3.8),r.grow=1.3,r.spin=e.r(-.12,.12)}});e.add(r.mesh),e.on(r=>{if(!r.riding)return;let i=e.inside(r,10);i>.01&&(r.fx.fog(t,n*i),r.fx.reverb(.15*i)),e.cue(r,`in`,e.s0,.3)&&r.fx.sound(`wind`,{gain:.6,rate:.7})})},t8=e=>{let t=e.p.n??5,n=e.p.color??9,r=e.by(70,120,170),i=e=>e%2?1:-1,a=Array.from({length:t},(r,a)=>({s:Math.min(e.track.length-1,e.s0+24+a/Math.max(1,t-1)*46),x:i(a)*e.r(5,24)*(a%3==2?.3:1),y:e.r(15,30),at:.75+a*.32+e.r(0,.12),c:t4(n,a/t+.03),c2:t4(n,a/t+.18),kind:a%3,r:e.r(.85,1.25)})),o=a.map(t=>{let n=e.pt(t.s,t.x,0);return n.y+=t.y,n}),s=a.map((t,n)=>e.pt(e.s0+n%5*.7,i(n)*4.4,-.2)),c=new L,l=new X({n:t*14,shape:`streak`,loop:!1,len:.1,glow:3,drag:.8,init:(t,n)=>{let r=Math.floor(t/14),i=t%14*.018;n.p.copy(s[r]),n.v.copy(o[r]).sub(s[r]).multiplyScalar(.8/(1-Math.exp(-.576))),n.v.x+=e.r(-.4,.4),n.c.set(`#ffd9a0`),n.life=.72,n.delay=a[r].at-.72+i,n.size=.1}}),u=new X({n:t*r,shape:`streak`,loop:!1,len:.13,drag:1.7,grav:-2.6,glow:1.7,occ:.85,fin:.01,fout:.55,init:(t,n)=>{let i=Math.floor(t/r),s=a[i];for(n.p.copy(o[i]),c.set(e.r(-1,1),e.r(-1,1),e.r(-1,1));c.lengthSq()>1||c.lengthSq()<.05;)c.set(e.r(-1,1),e.r(-1,1),e.r(-1,1));c.normalize(),s.kind===1&&(c.y*=.12,c.normalize()),n.v.copy(c).multiplyScalar(30*s.r*(s.kind===2?t%3?1:.5:e.r(.86,1))),n.c.set(s.kind===2&&t%3==0?s.c2:s.c),n.life=e.r(1.5,2.5),n.delay=s.at,n.size=e.r(.11,.19)}}),d=new X({n:t*Math.round(r*.4),shape:`star`,loop:!1,drag:1.5,grav:-3,glow:1.8,fin:.3,fout:.3,init:(n,r)=>{let i=n%t;r.p.copy(o[i]),r.v.set(e.r(-1,1),e.r(-1,1),e.r(-1,1)).normalize().multiplyScalar(e.r(8,24)),r.c.set(`#fff3c4`),r.life=e.r(.6,1.4),r.delay=a[i].at+e.r(.5,1.3),r.size=e.r(.15,.4)}});e.add(l.mesh),e.add(u.mesh),e.add(d.mesh);let f=e.at(e.s0),p=new Z(`metal`);for(let e of[-1,1]){p.box(1.1,.3,4,`#7a4a2a`,{at:[e*4.4,-.75,-1.4]});for(let t=0;t<5;t++)p.cyl(.2,.2,1.1,[`#ff3b30`,`#ffd21f`,`#2f8fe8`,`#2fd36b`,`#ff5fb0`][t],{at:[e*4.4,-.15,-t*.7],rot:[0,0,-e*7],seg:10}).torus(.2,.05,`#f2f4f8`,{at:[e*4.4+e*.07,.4,-t*.7],rot:[90,0,0],seg:10});p.rod([e*3.9,-.8,0],[0,-.75,0],.08,`#4a5063`).rod([e*3.9,-.8,-2.8],[0,-.75,-2.8],.08,`#4a5063`)}f.add(p.done());let m=-1e6,h=99,g=()=>{m=iy.value,h=0,l.fire(),u.fire(),d.fire()};e.on(n=>{for(e.cue(n,`go`,e.s0,1.5)&&(g(),n.fx.sound(`whoosh`,{gain:.5,rate:1.6})),pb(n,3.4+t*.32)&&g();h<t&&n.time-m>a[h].at;){let e=a[h];n.riding&&(n.fx.sound(`firework`,{at:o[h]}),n.fx.flash(e.c,.18,.25),h%2==0&&n.fx.sound(`spark`,{at:o[h],gain:.4,delay:.5})),h++}h===t&&n.riding&&(h=99,n.fx.sound(`cheer`,{gain:.5}))}),e.onReset(()=>{h=99;for(let e of[l,u,d])e.clear()})},n8=[`#ff3b5c`,`#ffd21f`,`#2fc7ff`,`#4ade6a`,`#b06bff`,`#ffffff`,`#ff8a1f`];function r8(){let e={uT:{value:0}},t=Y({u:e,blend:!0,pars:`varying float vH; varying vec3 vS;`,vert:`vS=normal; float n=vn(normal.xy*2.6+uT*3.+position.z*1.3)+.5*vn(normal.yz*5.3-uT*4.); vH=n; p+=normal*(n-.7)*.62*(1.+uT*.5);`,frag:`vec3 V=normalize(cameraPosition-vW); float e=abs(dot(V,normalize(vN))); float d=fbm(vS.xy*3.4+vec2(vS.z*2.,uT*2.))-.5; float d2=fbm(vS.yz*8.-uT*3.)-.5; float h=vH*.62+e*.3+.16+d*1.1+d2*.7-uT*1.35; vec3 smoke=vec3(.10,.085,.08)*(.6+.8*vH); col=mix(smoke,vec3(.85,.1,.01)*1.25,smoothstep(.12,.42,h)); col=mix(col,vec3(1.,.42,.05)*1.6,smoothstep(.45,.85,h)); col=mix(col,vec3(1.,.86,.45)*2.2,smoothstep(.95,1.3,h)); a=smoothstep(.0,.3,e)*(1.-smoothstep(.62,1.,uT));`});return Object.assign(t,{u:e})}var i8={firering:mb,neonring:hb,splash:gb,waterfall:_b,fog:e8,fireworks:t8,confetti:e=>{let t=e.at(e.s0),n=new Z(`metal`);for(let e of[-1,1])n.put(new Z(`metal`).cyl(.44,.3,1.5,`#ff4f8b`,{at:[0,.6,0],seg:16}).torus(.44,.08,`#ffd21f`,{at:[0,1.35,0],rot:[90,0,0],seg:18}).torus(.36,.05,`#ffffff`,{at:[0,.5,0],rot:[90,0,0],seg:18}).sphere(.36,`#7a4dff`,{at:[0,-.15,0],seg:12}).cyl(.4,.4,.02,`#1b1030`,{at:[0,1.34,0],seg:16}),{at:[e*2.7,-.55,0],rot:[18,0,e*16]}).box(.9,.3,.9,`#4a5063`,{at:[e*2.7,-.95,0]});r6(n,2.4),t.add(n.done());let r=new X({n:e.by(120,280,440),shape:`paper`,loop:!1,drag:1.5,grav:-1.5,sway:.35,fin:.01,fout:.15,follow:!0,init:(t,n)=>{let r=t%2?1:-1;e.pt(e.s0,r*2.7,.8,0,n.p),e.dir(e.s0,-r*e.r(-1.5,5),e.r(4,13),-e.r(-3,22),n.v),n.c.set(n8[t%7]),n.life=e.r(2.4,4),n.delay=e.r(0,.12),n.size=e.r(.06,.11),n.spin=e.r(4,11)}}),i=new X({n:e.by(16,36,60),shape:`streak`,loop:!1,drag:2,grav:-2,len:.2,glow:1.4,occ:1,init:(t,n)=>{let r=t%2?1:-1;e.pt(e.s0,r*2.7,.8,0,n.p),e.dir(e.s0,-r*e.r(0,6),e.r(8,16),-e.r(0,16),n.v),n.c.set(n8[t%7]),n.life=.9,n.size=.05}});e.add(r.mesh),e.add(i.mesh);let a=()=>{r.fire(),i.fire()};e.on(t=>{e.cue(t,`go`,e.s0,.42)&&(a(),t.fx.sound(`pop`),t.fx.sound(`cannon`,{gain:.5,rate:1.5}),t.fx.flash(`#fff4c8`,.2,.2)),e.cue(t,`ch`,e.s0)&&t.fx.sound(`cheer`,{gain:.6}),pb(t,4)&&a()}),e.onReset(()=>{r.clear(),i.clear()})},bubbles:e=>{let t=new X({n:Math.round(e.len*e.by(2.2,4.5,7)),shape:`bubble`,sway:.7,fin:.15,fout:.04,init:(t,n)=>{let r=e.r(-6,6);e.pt(e.r(e.s0,e.s1),r,e.r(-1.6,2.6),0,n.p),n.v.set(e.r(-.3,.3),e.r(.4,1.1),e.r(-.3,.3)),n.life=e.r(3,6),n.delay=e.r(0,20),n.size=t%9?e.r(.08,.3):e.r(.45,.85)}});e.add(t.mesh),g4(e,new Z(`metal`).box(.8,.7,.8,`#53c7e8`,{at:[0,-.6,0]}).box(.86,.12,.86,`#ffffff`,{at:[0,-.3,0]}).cyl(.06,.06,.6,`#ff7ab8`,{at:[0,0,0]}).torus(.32,.055,`#ff7ab8`,{at:[0,.55,0],seg:18}).sphere(.09,`#ffd21f`,{at:[.22,-.55,.41],seg:8}).geometry(),dy,9,(e,t)=>{t.position.set((e%2?1:-1)*2.6,0,0),t.rotation.y=e%2?-.6:.6},{shadow:!0});let n=0,r=new L;e.on(t=>{t.riding&&t.rider>e.s0&&t.rider<e.s1&&t.rider-n>5&&(n=t.rider,e.pt(t.rider+t.v*.16,e.r(-.8,.8),e.r(1,2),0,r),t.fx.sound(`pop`,{gain:.5,rate:e.r(1,1.7),at:r}),t.fx.burst(r,{count:12,colors:[`#ffffff`,`#c9f4ff`,`#ffd0f0`],size:.04,speed:2.4,up:.5,life:.35,glow:1.6,vel:e.dir(t.rider,0,0,-t.v*.8)}))}),e.onReset(()=>{n=0})},petals:e=>{let t=e.p.color??7,n=new O,r=(e,r)=>r.copy(e4(t,e*.073,n)).lerp(n.set(`#ffffff`),[.12,.3,.5][e%3]),i=new X({n:Math.round(e.len*e.by(3.5,8,12)),shape:`petal`,sway:1.1,init:(t,n)=>{e.pt(e.r(e.s0,e.s1),e.r(-7,7),e.r(.5,6),0,n.p),e.dir(e.s0,e.r(.3,1.6),0,e.r(-.5,1.5),n.v),n.v.y=-e.r(.6,1.2),r(t,n.c),n.life=e.r(4,6.5),n.delay=e.r(0,20),n.size=e.r(.08,.15),n.spin=e.r(1.6,5)}});e.add(i.mesh);let a=o6(e.s0+3,e.s1,9).filter(t=>e.ground(t)>-12),o=new Z().raw(Q([{at:[0,-.4,0],w:.42,h:.42},{at:[.1,1.2,0],w:.27,h:.27},{at:[-.15,2.6,.1],w:.2,h:.2},{at:[.2,4,0],w:.08,h:.08}],{color:`#6b4a3a`,seg:7,up:[0,0,1]}),`solid`).rod([0,2,0],[1.4,3.6,.3],.11,`#6b4a3a`).rod([0,2.2,0],[-1.3,3.8,-.4],.11,`#6b4a3a`),s=r(1,new O).getHexString(),c=r(2,new O).getHexString();for(let t=0;t<12;t++){let n=t*2.4,r=.6+t%3*.75;o.ball(1.05-t%3*.12,`#`+(t%2?s:c),{at:[Math.cos(n)*r,4+e.r(-.5,1.1)-r*.25,Math.sin(n)*r],s:[1.1,.8,1.1],detail:1})}if(a.length){let t=o.geometry(),n=new R;m4(e,t,Object.assign(gp.solid.clone(),{emissive:new O(`#`+s),emissiveIntensity:.16,userData:{}}),a.length,(t,r)=>{let i=t%2?1:-1,o=sn((3.5-e.ground(a[t],i*7))/4.6,1,2.4),s=i*(2.4+3.3*o+e.r(0,1.2));return e.move(n,a[t],`up`),r.position.set(s,e.ground(a[t],s),0),r.rotation.y=e.r(0,6),r.scale.setScalar(o),n.matrix},{shadow:!0})}e.on(t=>{e.cue(t,`in`,e.s0,.2)&&t.fx.sound(`chime`,{gain:.6,rate:.8})})},lightning:e=>{let t=e.at(e.s0,`up`),n=e.side*6.2,r=Math.max(e.ground(e.s0,n),-14),i=new Z;(r<=-14||e.floating)&&t3(e,i,e.s0,n,0,r+.2,2),i.ball(1.5,`#4a423c`,{at:[n,r-.3,0],s:[1.3,.55,1.3]});let a=Math.max(2.4,r+6);i.cyl(.07,.16,a-r,`#7c8496`,{at:[n,(a+r)/2,0],seg:6}).ball(.28,`#ffd45a`,{at:[n,a-.5,0],detail:1}).cone(.07,.8,`#dfe5f2`,{at:[n,a+.35,0]});for(let e=1;e<4;e++)i.torus(.25,.045,`#c0503a`,{at:[n,r+(a-r)*e/4.4,0],rot:[90,0,0],seg:10});t.add(i.done());let o=new Z;for(let t=0;t<15;t++)o.ball(e.r(1.6,3.1),r4(`#5b6078`,e.r(-.35,.12)),{at:[n+e.r(-6.5,6.5),17+e.r(-.7,1.6),e.r(-4,4)],s:[1.35,.62,1.15],detail:1});let s=new ii({vertexColors:!0,roughness:1,emissive:`#8fa8ff`,emissiveIntensity:0}),c=o.build({materials:{solid:s},shadow:!1});t.add(c);let l=new en({vertexColors:!0,transparent:!0}),u=[0,1,2].map(()=>{let r=$(function(e,t,n,r){let i=new Z,a=(t,n,r,o,s)=>{let c=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),l=t;for(let u=1;u<=r;u++){let d=u/r,f=u===r?0:c*.085,p=[t[0]+(n[0]-t[0])*d+e.r(-f,f),t[1]+(n[1]-t[1])*d+e.r(-f,f)*.4,t[2]+(n[2]-t[2])*d+e.r(-f,f)];i.rod(l,p,o*(1-d*.45),`#dfe9ff`,{glow:6,seg:4}),s&&e.rnd()<.42&&a(p,[p[0]+e.r(-.35,.35)*c*.5,p[1]-c*e.r(.12,.3),p[2]+e.r(-.35,.35)*c*.5],4,o*.45,s-1),l=p}};return a(t,n,11,r,2),i.geometry()}(e,[n+e.r(-2,2),16.4,e.r(-1,1)],[n,a+.6,0],.11),l,8);return r.visible=!1,r.frustumCulled=!1,t.add(r),r}),d=$(new g(9,17-a+5),Y({add:!0,occ:0,side:2,u:{uK:{value:0}},frag:`vec2 q=vUv*2.-1.; col=vec3(.45,.6,1.)*exp(-abs(q.x)*4.5)*(1.-q.y*q.y)*uK*.75;`}),7);d.position.set(n,(17+a)/2,0),t.add(d);let f=new X({n:e.by(40,90),shape:`streak`,loop:!1,grav:-11,len:.05,glow:4,init:(r,i)=>{e.pt(e.s0,0,0,0,i.p);let o=t.matrix;i.p.set(n,a,0).applyMatrix4(o),i.v.set(e.r(-1,1),e.r(-.2,1),e.r(-1,1)).normalize().multiplyScalar(e.r(3,11)),i.c.set(`#cfe0ff`),i.life=e.r(.4,1),i.size=.035}});e.add(f.mesh);let p=9,m=new L(n,a,0).applyMatrix4(t.matrix);e.on(t=>{e.cue(t,`pre`,e.s0,1.1)&&(t.fx.darkness(.3),t.fx.sound(`spark`,{at:m,gain:.5}),p=.6),e.cue(t,`go`,e.s0,.55)&&(p=0,f.fire(),t.fx.sound(`thunder`,{at:m}),t.fx.flash(`#b9ccff`,.55,.22),t.fx.shake(1.1,.8),t.fx.burst(m,{count:40,colors:[`#ffffff`,`#9fc0ff`],size:.07,speed:9,up:3,life:.7,glow:4})),pb(t,2.6)&&(p=0,f.fire()),p+=t.dt;let n=p<.6?Math.max(0,1-p*1.7)*(.45+.55*Math.abs(Math.sin(p*52))):0,r=Math.floor(p/.09)%3;u.forEach((e,t)=>{e.visible=n>.05&&t===r}),l.opacity=Math.min(1,n*1.6),d.material.uniforms.uK.value=n,d.visible=n>.02,s.emissiveIntensity=n*1.4+.12*Math.max(0,Math.sin(t.time*7)*Math.sin(t.time*3.1)),c.position.x=Math.sin(t.time*.3)*.5}),e.onReset(()=>{p=9})},lasers:e=>{let t=e.p.color??3,n=o6(e.s0+1,e.s1,3.2),r=n.length*2,i=new ni,a=new _n,o=new O;g4(e,new Z(`metal`).box(.7,.22,.7,`#3a3f52`,{at:[0,-.6,0]}).cyl(.2,.26,.4,`#565d78`,{at:[0,-.35,0],seg:10}).sphere(.24,`#22263a`,{at:[0,-.1,0],seg:10}).geometry(),dy,3.2,(e,t)=>{t.position.x=(e%2?1:-1)*2.5},{a:e.s0+1,per:2});let s=new x(.16,.16,26,6,1,!0);s.translate(0,13,0);let c=Y({add:!0,occ:.75,side:2,frag:`vec3 V=normalize(cameraPosition-vW); float e=abs(dot(V,normalize(vN))); float l=(1.-vUv.y)*.8+.2; col=vC*(pow(e,3.)*.35+pow(e,20.)*1.5)*l+pow(e,60.)*.3*l;`,vc:!0});s.setAttribute(`color`,new ue(new Float32Array(s.attributes.position.count*3).fill(1),3));let l=n.map(t=>(e.move(a,t),a.matrix.clone())),u=new _n,d=m4(e,s,c,r,()=>void 0,{color:(e,n)=>{e4(t,e*.11,n)}});d.frustumCulled=!1,d.renderOrder=8;let f=new X({n:r,static:!0,glow:1.5,init:(r,i)=>{e.pt(n[r>>1],(r%2?1:-1)*2.5,-.05,0,i.p),i.c.copy(e4(t,r*.11,o)),i.size=.5}});e.add(f.mesh);let p=new X({n:Math.round(e.len*e.by(.15,.6)),shape:`smoke`,near:[3,9],alpha:.12,sway:1,fin:.3,fout:.3,init:(n,r)=>{e.pt(e.r(e.s0,e.s1),e.r(-4,4),e.r(2,5),0,r.p),e4(t,n*.1,r.c).lerp(o.set(`#ffffff`),.4),r.life=6,r.delay=e.r(0,9),r.size=e.r(1.5,2.8)}});e.add(p.mesh),e.on(t=>{for(let e=0;e<r;e++){let n=e%2?1:-1,r=e>>1,a=Math.floor(t.time*3+r*.5)%4!=3||e%3==0,o=.05+.62*Math.sin(t.time*1.9+r*.42+e%2*1.2);u.position.set(n*2.5,-.05,0),u.rotation.set(.35*Math.sin(t.time*1.1+r*.7),0,n*o),u.scale.set(a?1:.001,a?1:.001,a?1:.001),u.updateMatrix(),d.setMatrixAt(e,i.multiplyMatrices(l[r],u.matrix))}d.instanceMatrix.needsUpdate=!0,e.cue(t,`in`)&&t.fx.sound(`laser`),t.riding&&t.rider>e.s0&&t.rider<e.s1&&Math.floor(t.time*1.5)!==Math.floor((t.time-t.dt)*1.5)&&t.fx.sound(`laser`,{gain:.35,rate:e.r(.8,1.6)})})},explosion:e=>{let t=e.size,n=e.side*(4.6+2.6*t),r=e.at(e.s0,`up`),i=Math.max(e.ground(e.s0,n),-4),a=new Z(`metal`),o=i<-3.999?-2.2:i;(o>i||e.floating)&&t3(e,a,e.s0,n,0,o,2.2+t*.6);let s=()=>new Z(`metal`).cyl(.42,.42,1.2,`#d8261c`,{at:[0,.6,0],seg:14}).torus(.42,.045,`#8f1812`,{at:[0,.4,0],rot:[90,0,0],seg:14,tubeSeg:5}).torus(.42,.045,`#8f1812`,{at:[0,.85,0],rot:[90,0,0],seg:14,tubeSeg:5}).cyl(.43,.43,.26,`#ffd21f`,{at:[0,.62,0],seg:14}).cyl(.36,.36,.03,`#5d0f0b`,{at:[0,1.21,0],seg:14}),c=new R;c.position.set(n,o,0),r.add(c);let l=new Z(`metal`);for(let[e,t,n,r]of[[0,0,0,0],[.95,0,.25,0],[-.9,0,.35,0],[.45,0,-.85,0],[-.5,0,-.8,0],[.45,1.22,.1,0],[-.45,1.22,.05,0],[0,2.44,.05,0]])l.put(s(),{at:[e,t,n],rot:[0,r,0]});l.box(3.6,.2,3.2,`#8b5a30`,{at:[0,-.05,0]});let d=l.done();d.scale.setScalar(.75+t*.35),c.add(d),r.add(a.done());let f=_y({rep:1.6,card:!0,gain:1.1}),p=$(t6([0,3.5,0],1.5,2.2,{n:2}),f,9);d.add(p);let m=Array.from({length:e.by(2,4)},(i,a)=>{let s=r8(),c=$(new pn(1,e.by(8,14)),s,8);return c.position.set(n+e.r(-1,1)*t*+!!a,o+1+a*1.5*t,e.r(-1,1)*t*+!!a),c.visible=!1,c.frustumCulled=!1,r.add(c),{o:c,mt:s,r:(a?e.r(1.8,2.5):3.3)*t,d:a*.07}}),h=$(new u(.82,1,48).rotateX(-Math.PI/2),Y({add:!0,occ:.1,side:2,u:{uK:{value:0}},frag:`col=vec3(1.,.6,.25)*uK*.8;`}),7);h.position.set(n,o+.6,0),h.visible=!1,r.add(h);let g=new X({n:e.by(16,50,90),shape:`smoke`,loop:!1,drag:1.3,grav:.8,alpha:.85,fin:.12,init:(i,a)=>{a.p.set(n+e.r(-1,1)*t,o+e.r(.5,3)*t,e.r(-1,1)*t).applyMatrix4(r.matrix),a.v.set(e.r(-1,1),e.r(.3,1.5),e.r(-1,1)).normalize().multiplyScalar(e.r(3,9)*t),a.c.set(`#4a413c`).multiplyScalar(e.r(.5,1.2)),a.life=e.r(2,4.2),a.delay=.22+e.r(0,.25),a.size=1.1*t,a.grow=3.2,a.spin=e.r(-.5,.5)}}),_=new X({n:e.by(70,160,260),shape:`streak`,loop:!1,grav:-9,drag:.5,len:.05,glow:4,init:(i,a)=>{a.p.set(n,o+1.5,0).applyMatrix4(r.matrix),a.v.set(e.r(-1,1),e.r(-.1,1.2),e.r(-1,1)).normalize().multiplyScalar(e.r(8,26)*t),a.c.set(e.rnd()<.5?`#ffb04a`:`#ffe3a0`),a.life=e.r(.6,1.6),a.size=e.r(.04,.08)}});e.add(g.mesh),e.add(_.mesh);let v=new _4(e.by(16,34),new Z(`metal`).box(.5,.06,.4,`#c02a20`).box(.2,.07,.42,`#ffd21f`,{at:[.1,0,0]}).geometry(),dy);v.mesh.visible=!1,e.add(v.mesh);let y=99,b=new L(n,o+1.5,0).applyMatrix4(r.matrix),x=e.dir(e.s0,1,0,0),S=()=>{y=0,c.visible=!1,g.fire(),_.fire(),v.mesh.visible=!0;for(let t=0;t<v.n;t++){v.live[t]=1,v.pos[t].copy(b),v.floor[t]=b.y-1.4,v.vel[t].set(e.r(-1,1),e.r(.3,1.4),e.r(-1,1)).normalize().multiplyScalar(e.r(5,17));let n=v.vel[t].dot(x);n*e.side<0&&v.vel[t].addScaledVector(x,-1.8*n),v.w[t].set(e.r(-12,12),e.r(-12,12),e.r(-12,12)),v.scale[t].setScalar(e.r(.5,1.3))}};e.on(n=>{e.cue(n,`hiss`,e.s0,1.4)&&n.fx.sound(`spark`,{at:b}),e.cue(n,`go`,e.s0,.5)&&(S(),n.fx.sound(`boom`,{at:b}),n.fx.flash(`#ff9a4a`,.45,.2),n.fx.tint(`#ff7a2a`,.25,.8),n.fx.shake(1.6*Math.sqrt(t),1.1),n.fx.burst(b,{count:70,colors:[`#ffcf7a`,`#ff7a2a`,`#5a4a42`],size:.16,speed:14,up:6,life:1.4,glow:2.5})),pb(n,6)&&S(),!n.riding&&y>3.6&&y<90&&(y=99,c.visible=!0,v.mesh.visible=!1),y+=n.dt;for(let e of m){let t=(y-e.d)/1.15;e.o.visible=t>0&&t<1,e.o.visible&&(e.mt.u.uT.value=t,e.o.scale.setScalar(e.r*(.25+.95*(1-Math.exp(-t*7)))),e.o.position.y+=n.dt*1.5,e.o.rotation.y=t*1.2)}let r=y/.55;h.visible=r<1,h.scale.setScalar(1+15*t*r),h.material.uniforms.uK.value=(1-r)**2,y<6&&v.step(n.dt)});let C=m.map(e=>e.o.position.y);e.onReset(()=>{y=99,c.visible=!0,v.mesh.visible=!1,g.clear(),_.clear(),m.forEach((e,t)=>{e.o.visible=!1,e.o.position.y=C[t]})})},disco:e=>{let t=e.at(e.s0),n=new Z(`metal`),r=[[-3.7,-.9,0],[-4,2,0],[-3,5.8,0],[0,7.9,0],[3,5.8,0],[4,2,0],[3.7,-.9,0]];for(let e of[-.28,.28])n.tube(r.map(([t,n])=>[t,n,e]),.07,`#cfd6e6`,{seg:40});let i=new l(r.map(e=>new L(...e)));for(let e=0;e<26;e++){let t=i.getPoint(e/26),r=i.getPoint((e+1)/26);n.rod([t.x,t.y,e%2?.28:-.28],[r.x,r.y,e%2?-.28:.28],.03,`#aeb6ca`)}n.rod([0,7.9,0],[0,7.1499999999999995,0],.04,`#dfe5f2`),r6(n,3.6),t.add(n.done());let a=new R;a.position.y=5.6,t.add(a);let o=Y({pars:`varying vec3 vS;`,vert:`vS=normalize(position);`,frag:`float la=asin(clamp(vS.y,-1.,1.)), lo=atan(vS.z,vS.x); vec2 q=vec2(lo*5.1*max(.35,cos(floor(la*5.1+.5)/5.1)),la*5.1); vec2 id=floor(q+.5), f=abs(fract(q+.5)-.5); float gr=smoothstep(.5,.43,max(f.x,f.y)); vec3 n=normalize(vN+.35*(vec3(h2(id),h2(id+7.),h2(id+13.))-.5)); vec3 V=normalize(cameraPosition-vW); vec3 r=reflect(-V,n); float s=pow(max(0.,sin(r.x*5.+r.y*7.+uTime*1.2)),6.); vec3 k=hsl(fract(h2(id)*.6+r.y*.3+uTime*.08),.7,.6); col=(mix(vec3(.16,.19,.3),vec3(.85,.92,1.),r.y*.5+.5)*.75+k*s*2.4)*mix(.18,1.,gr);`});a.add($(new pi(1.55,32,20),o));let s=new O,c=new X({n:e.by(60,130,200),static:!0,glow:1.25,follow:!0,init:(t,n)=>{let r=e.r(0,I),i=e.r(-1.25,.35),a=e.r(3.8,9);n.p.set(Math.cos(r)*Math.cos(i)*a,Math.max(-6.4,Math.sin(i)*a),Math.sin(r)*Math.cos(i)*a),e4(9,t*.137,n.c).lerp(s.set(`#ffffff`),.25),n.size=e.r(.18,.42)}}),u=new R;a.add(u),u.add(c.mesh);let d=[];for(let e=0;e<8;e++){let t=new x(.75,.05,9,10,1,!0).translate(0,4.5,0).rotateX(Math.PI/2+.35+e%3*.32).rotateY(e/8*I),n=new Float32Array(t.attributes.position.count*3);e4(9,e/8,s);for(let e=0;e<n.length;e+=3)s.toArray(n,e);t.setAttribute(`color`,new ue(n,3)),d.push(t)}let f=Y({add:!0,occ:.15,vc:!0,side:2,frag:`vec3 V=normalize(cameraPosition-vW); float e=pow(abs(dot(V,normalize(vN))),2.); float l=pow(1.-vUv.y,1.6)*.0+pow(vUv.y,.0)*(1.-vUv.y); col=vC*e*(1.-vUv.y)*(1.-vUv.y)*.55; col+=vC*l*e*.12;`}),p=$(n6(d),f,7);a.add(p);let m=Y({side:2,frag:`vec2 q=vec2(vUv.x*6.,vUv.y/1.1); vec2 id=floor(q), f=abs(fract(q)-.5); float b=floor(uTime*2.2); float on=.25+.95*step(.45,h2(id+b*1.7)); vec3 c=hsl(fract(h2(id+floor(uTime*.7))+.1),1.,.55); col=mix(vec3(.05,.05,.08),c*on,smoothstep(.5,.44,max(f.x,f.y)));`});e.add($(s2(e.track,Math.max(0,e.s0-7),Math.min(e.track.length,e.s0+7),[[-3.3,-.85],[3.3,-.85]],{closed:!1,step:1}),m)),e.on(t=>{a.rotation.y=t.time*.5,u.rotation.y=t.time*.35,p.rotation.y=-t.time*1.1,e.cue(t,`in`,e.s0,.5)&&t.fx.sound(`chime`),e.cue(t,`p`,e.s0)&&(t.fx.flash(`#ff9bea`,.18,.3),t.fx.sound(`magic`,{gain:.5}))})},crowd:e=>{let t=e.side,n=new Z(`metal`);for(let r=0;r<3;r++)g3(e,n,[{p:[[2.7+r*1.05,-1.1],[3.78+r*1.05,-1.1],[3.78+r*1.05,-.7+r*.62],[2.7+r*1.05,-.7+r*.62]].map(([e,n])=>[e*t,n]).sort(()=>0),c:r%2?`#e9edf5`:`#cfd6e6`,b:`solid`},{p:[[2.7+r*1.05,-.72+r*.62],[2.78+r*1.05,-.72+r*.62],[2.78+r*1.05,-.62+r*.62],[2.7+r*1.05,-.62+r*.62]].map(([e,n])=>[e*t,n]),c:`#ff3b5c`,b:`solid`}]);e.add(n.build({materials:{solid:new ii({vertexColors:!0,side:2,roughness:.8})}}));for(let n of o6(e.s0+1,e.s1,7)){let r=e.at(n,`up`),i=new Z(`metal`);e3(e,i,n,t*3.4,-1.1,{r:.16}),e3(e,i,n,t*5.4,-1.1,{r:.16}),r.add(i.done())}let r=new Z(`metal`);g3(e,r,[{p:c2(.045,5,t*2.5,.35),c:`#ffffff`,step:1}]),e.add(r.done()),g4(e,new Z(`metal`).box(.07,1.4,.07,`#ffffff`,{at:[t*2.5,-.35,0]}).geometry(),dy,2);let i=[],a=n8;for(let n=0;n<e.len/.5;n++){let r=e.s0+n*.5,s=e.pt(r,t*2.47,.33),c=e.pt(r+.36,t*2.47,.33),l=e.pt(r+.18,t*2.45,-.12),u=new o().setFromPoints([s,c,l]),d=new O(a[n%7]);u.setAttribute(`uv`,new st([0,0,0,0,0,1],2)),u.setAttribute(`normal`,new st([0,1,0,0,1,0,0,1,0],3)),u.setAttribute(`color`,new st([d.r,d.g,d.b,d.r,d.g,d.b,d.r,d.g,d.b],3)),i.push(u)}e.add($(n6(i),hy(.4)));let s=e=>{let t=new Z().cyl(.17,.24,.72,`#ffffff`,{at:[0,.75,0],seg:8}).cyl(.1,.1,.5,`#33405f`,{at:[.1,.2,0],seg:6}).cyl(.1,.1,.5,`#33405f`,{at:[-.1,.2,0],seg:6}),n=new Z().ball(.21,`#ffd9b8`,{at:[0,1.33,0],detail:2}).dome(.235,e,{at:[0,1.36,-.03],rot:[-14,0,0],seg:10}).box(.045,.07,.03,`#1b1420`,{at:[.075,1.35,.19]}).box(.045,.07,.03,`#1b1420`,{at:[-.075,1.35,.19]}).ball(.06,`#a3222c`,{at:[0,1.24,.185],s:[1,1,.4]});for(let e of[-1,1])t.rod([e*.18,1.02,0],[e*.38,1.38,.05],.06,`#ffffff`),n.rod([e*.38,1.38,.05],[e*.33,1.78,.08],.05,`#ffd9b8`).ball(.075,`#ffd9b8`,{at:[e*.33,1.83,.08],detail:1});return[t.geometry(),n.geometry()]},c=e=>{let t=e.clone();return t.userData={},t.onBeforeCompile=e=>{e.uniforms.uTime=iy,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float ph=fract(instanceMatrix[3].x*3.71+instanceMatrix[3].z*1.93)*6.283; float up=smoothstep(1.05,1.8,transformed.y)*smoothstep(.2,.3,abs(transformed.x)); transformed.x+=sin(uTime*9.+ph)*.2*up; transformed.y+=.22*abs(sin(uTime*5.5+ph)); transformed.x+=.05*sin(uTime*5.5+ph)*transformed.y;`)},t.customProgramCacheKey=()=>`gcrowd`,t},l=Math.floor(e.len/.62)*3,u=new R,d=[`#2a1c18`,`#6b4226`,`#caa04a`],f=c(gp.solid),p=Array.from({length:l},(e,t)=>t).filter(()=>e.rnd()>.08);d.forEach((n,r)=>{let[i,a]=s(n),o=p.filter(e=>e%3===r),c=o.map(t=>({s:e.s0+.3+(Math.floor(t/3)+t%3*.5/3)*.62,r:t%3,j:e.r(-.12,.12),k:e.r(.86,1.1),a:e.r(-.25,.25)})),l=(n,r)=>{let i=c[n];return e.move(u,i.s),r.position.set(t*(3.28+i.r*1.05+i.j),-.68+i.r*.62,0),r.rotation.y=-t*(Math.PI/2-.55)+i.a,r.scale.setScalar(i.k),u.matrix};m4(e,i,f,o.length,l,{shadow:!0,color:(t,n)=>n.set(n8[Math.floor(e.rnd()*7)])}),m4(e,a,f,o.length,l)});let m=i6(`いっけぇーー！`,5.4,.95,{bg:`#ff3b5c`,fg:`#ffffff`,edge:`#a3142f`}),h=e.at(e.s0+Math.min(e.len*.5,9),`rail`),g=new R;g.position.set(t*5.7,3.15,0),g.rotation.y=-t*.9,g.add(m),g.add(new Z(`metal`).cyl(.05,.05,3.2,`#ffffff`,{at:[-2.75,-1.1,-.05]}).cyl(.05,.05,3.2,`#ffffff`,{at:[2.75,-1.1,-.05]}).box(5.6,1.12,.06,`#ffffff`,{at:[0,0,-.05]}).done()),h.add(g),e.on(n=>{g.rotation.z=Math.sin(n.time*4)*.04,g.position.y=3.15+.12*Math.abs(Math.sin(n.time*5)),e.cue(n,`in`,e.s0,.5)&&n.fx.sound(`cheer`,{at:e.pt(e.s0+e.len/2,t*4,1)})})},sign:e=>{let t=t4(e.p.color??2,.12),n=[`#ffd21f`,`#ffffff`,`#25d7ea`,`#ff8a1f`,`#2fd36b`].includes(t),r=e.at(e.s0),i=new Z(`metal`);i.box(10.1,3.4000000000000004,.34,r4(t,-.35),{at:[0,5.1,-.14]}).box(9.85,3.1500000000000004,.4,`#ffffff`,{at:[0,5.1,-.13]});for(let e of[-1,1]){i.cyl(.2,.2,7.6,`#e9edf5`,{at:[e*4.4,2.55,-.45],seg:10});for(let n=0;n<6;n++)i.cyl(.21,.21,.5,t,{at:[e*4.4,-.4+n*1.05,-.45],seg:10});i.ball(.42,t,{at:[e*4.4,6.75,-.45],detail:2})}i.extrude([[-1.4,0],[1.4,0],[0,1.1]],.3,t,{at:[0,6.799999999999999,-.1]}),r6(i,4.4,{z:-.45,y:-1.1}),r.add(i.done());let a=i6(e.ctx.item.text??`ここから本番！`,9.4,2.7,{bg:t,fg:n?`#20184a`:`#ffffff`,edge:n?`#ffffff`:`#20184a`,glow:.86});a.position.set(0,5.1,.09),r.add(a);let o=i6(`★`,9.4,2.7,{bg:t,fg:`#ffffff`});o.position.set(0,5.1,-.33),o.rotation.y=Math.PI,r.add(o);let s=[],c=4.94;for(let e=0;e<22;e++)s.push([-4.94+e/22*2*c,6.6899999999999995,.12]);for(let e=0;e<6;e++)s.push([c,6.6899999999999995-e/6*2*1.59,.12]);for(let e=0;e<22;e++)s.push([c-e/22*2*c,3.51,.12]);for(let e=0;e<6;e++)s.push([-4.94,3.51+e/6*2*1.59,.12]);let l=new gr(new pi(.115,8,6),new en,s.length),u=new _n,d=new O;s.forEach((e,t)=>{u.position.set(...e),u.updateMatrix(),l.setMatrixAt(t,u.matrix),l.setColorAt(t,d.set(`#ffe9a8`))}),r.add(l),e.on(t=>{let n=Math.floor(t.time*7);for(let e=0;e<s.length;e++)l.setColorAt(e,d.set(`#ffdf8a`).multiplyScalar((e+n)%3?.55:3));l.instanceColor.needsUpdate=!0,e.cue(t,`p`,e.s0,.8)&&t.fx.sound(`chime`,{gain:.5})})},telop:e=>{let t=e.at(e.s0),n=new Z().box(2.6,1.3,.12,`#20184a`,{at:[0,4.6,0],glow:1}).box(2.4,1.1,.16,`#ffffff`,{at:[0,4.6,0],glow:1}).extrude([[-.25,0],[.25,0],[0,-.5]],.14,`#ffffff`,{at:[-.5,4.06,0],glow:1});for(let[e,t]of[[4.85,1.8],[4.6,1.8],[4.35,1.1]])n.box(t,.11,.2,`#7a4dff`,{at:[(t-1.8)/2,e,0],glow:1});let r=n.done();t.add(r),e.on(e=>{r.visible=!e.riding})},worldgate:e=>{let t=mr[e.p.theme??7]??mr[7],n=e.at(e.s0),r=new R;r.position.y=1.3,n.add(r);let[i,a,o]=t.sky,s=t.style.body===`#ffffff`?t.style.spine:t.style.body,c={uA:{value:new O(i)},uB:{value:new O(a)},uC:{value:new O(o)},uD:{value:new O(s)},uK:{value:0},uR:{value:5.4}},l=Y({u:c,blend:!0,side:2,depthWrite:!0,pars:`varying vec2 vP;`,vert:`vP=position.xy; float r=length(p.xy)/uR; p.z-=(1.-r)*(1.-r)*2.2*(1.+uK);`,frag:`
    float r=length(vP)/uR; float an=atan(vP.y,vP.x); float sw=an+(1.-r)*(1.-r)*5.2+uTime*.55+uK*(1.-r)*3.; vec2 q=vec2(cos(sw),sin(sw))*r;
    float n=fbm(q*3.2+vec2(uTime*.12,-uTime*.09)); float n2=fbm(q*6.5+n*2.2-uTime*.16); float arm=.5+.5*sin(sw*3.+n*5.);
    vec3 c=mix(uA,uB,smoothstep(.25,.7,n+.2*arm)); c=mix(c,uC,smoothstep(.42,.82,n2+.25*arm)); c=mix(c,uD*1.3,pow(arm,5.)*.4*r);
    float core=exp(-r*r*7.); vec2 sg=vec2(sw*9./3.1416,r*13.-uTime*1.7); float st=step(.9,h2(floor(sg)))*smoothstep(.42,.05,length(fract(sg)-.5));
    c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,1.35); col=max(c,0.)*(.5+.45*arm)+uC*core*.8+(uC+.2)*core*core*.6+(uC+.3)*st*1.1*smoothstep(.12,.5,r); float rim=smoothstep(.86,1.,r); col+=mix(uC,uD,.55)*rim*rim*1.2; col*=1.+uK*.3; a=smoothstep(1.,.985,r);`});r.add($(new ne(5.4,72,0,I),l,6).add(new _n)),r.children[0].geometry.dispose(),r.children[0].geometry=new u(.001,5.4,72,14);let d=n4(`#cfc6e8`,t.style.support,.35),f=new R,p=new R;r.add(f,p);let m=new Z(`metal`).torus(5.7,.44,d,{seg:64,tubeSeg:8}).torus(5.46,.1,s,{seg:64,glow:2.6}).torus(6.180000000000001,.09,`#ffd45a`,{seg:64});for(let e=0;e<12;e++){let t=e/12*I,n=[Math.cos(t)*5.74,Math.sin(t)*5.74,0];m.box(.62,.95,1.1,r4(d,-.18),{at:n,rot:[0,0,t*180/Math.PI]}).box(.36,.12,1.16,s,{at:n,rot:[0,0,t*180/Math.PI+e%3*45],glow:2.8}).box(.12,.4,1.16,s,{at:n,rot:[0,0,t*180/Math.PI+e%2*30],glow:2.8})}f.add(m.done());let h=new Z(`metal`).torus(6.9,.1,`#ffd45a`,{seg:64});for(let e=0;e<6;e++){let t=e/6*I;h.cone(.4,1.2,o,{at:[Math.cos(t)*7.45,Math.sin(t)*7.45,0],rot:[0,0,t*180/Math.PI-90],glow:1.5,seg:5}).cone(.4,.7,s,{at:[Math.cos(t)*6.5,Math.sin(t)*6.5,0],rot:[0,0,t*180/Math.PI+90],glow:1.5,seg:5})}p.add(h.done());let g=$(new u(4.86,5.4*1.75,72,1),Y({u:c,add:!0,occ:.1,side:2,frag:`float r=length(vUv-.5)*2.*1.75; float an=atan(vUv.y-.5,vUv.x-.5); float ry=.6+.4*sin(an*9.+uTime)*sin(an*5.-uTime*.7); col=mix(uC,uD,.4)*pow(max(0.,1.-(r-.95)/.8),3.)*ry*(.5+.9*uK);`}),7);g.position.z=-.3,r.add(g);let _=new X({n:e.by(60,150,240),shape:`streak`,len:.12,glow:2.4,init:(t,n)=>{let r=e.r(0,I),i=e.r(3.78,8.64),a=e.r(4,13),c=e.r(.9,1.7);e.pt(e.s0,Math.cos(r)*i,1.3+Math.sin(r)*i,a,n.p),e.dir(e.s0,-Math.cos(r)*i*.75/c,-Math.sin(r)*i*.75/c,-a/c,n.v),n.c.set(t%3?o:s),n.life=c,n.delay=e.r(0,9),n.size=.05}});e.add(_.mesh),e.on(t=>{f.rotation.z=t.time*.16,p.rotation.z=-t.time*.3;let n=t.riding?r3(e.tta(t),1.6,0)*+(e.tta(t)>-.4):0;c.uK.value=n+.1*Math.sin(t.time*1.7),_.u.uK.value=.6+.4*n,e.cue(t,`a`,e.s0,1.2)&&t.fx.sound(`magic`,{at:e.pt(e.s0,0,1)}),n>.05&&t.rider<e.s0&&t.fx.shake(.25*n,.1),e.cue(t,`b`,e.s0,.03)&&(t.fx.sound(`warp`),t.fx.sound(`boom`,{gain:.5,rate:.7}),t.fx.flash(o,1,.8),t.fx.tint(a,.5,1.4),t.fx.shake(.8,.7))})}};function a8(e,t,n,r){let i=e.at(t),a=new Z(`metal`).torus(3,.12,`#f2f4f8`,{at:[0,1.1,0],seg:44,tubeSeg:7}).torus(3,.07,n,{at:[0,1.1,.1],seg:44,glow:1.8});return r6(a,1.6,{y:-1.6}),a.rod([-1.2,-1.5,0],[-1.55,-1.45,0],.08,`#4a5063`),r(a,.22),i.add(a.done()),i}var o8=(e,t,n,r,i,a,o)=>{for(let s=0;s<9;s++){let c=n+(r-n)*s/8;e.box(.26,Math.abs(r-n)*t/9+.05,.1,i,{at:[Math.cos(c)*t,a+Math.sin(c)*t,o],rot:[0,0,c*180/Math.PI],glow:1.6})}let s=Math.sign(r-n),c=r+s*.16;e.cone(.36,.55,i,{at:[Math.cos(c)*t,a+Math.sin(c)*t,o],rot:[0,0,c*180/Math.PI+(s>0?0:180)],glow:1.6,seg:4})},s8={spin:e=>{let t=(e.p.turns??1)<0?1:-1;for(let n of[e.s0,e.s1]){let r=a8(e,n,`#ff5fb0`,()=>{}),i=new R;i.position.y=4.95,r.add(i);let a=new Z(`metal`);o8(a,.72,t>0?.2:Math.PI-.2,t>0?2.7:.44,`#ff5fb0`,0,0),o8(a,.72,t>0?.2+Math.PI:-.2,t>0?2.7+Math.PI:.44-Math.PI,`#ffd21f`,0,0),i.add(a.done()),e.on(e=>{i.rotation.z=t*e.time*1.6})}e.on(t=>{e.cue(t,`in`)&&t.fx.sound(`whoosh`,{rate:.8,gain:.6})})},back:e=>{a8(e,e.s0,`#ffb020`,(e,t)=>{o8(e,.62,-.1,Math.PI+.1,`#ffb020`,4.8,t)}),a8(e,e.s1,`#7fd8ff`,(e,t)=>{e.cone(.5,.75,`#7fd8ff`,{at:[0,4.95,t],glow:1.6,seg:4}).box(.24,.55,.1,`#7fd8ff`,{at:[0,4.4,t],glow:1.6})}),e.on(t=>{e.cue(t,`in`)&&t.fx.sound(`whoosh`,{rate:.7})})},photo:e=>{let t=e.at(e.s0+5),n=new R;n.position.set(2.75,3.1,0),t.add(n),n.add(new Z(`metal`).box(1.7,1.15,.8,`#2b3040`).box(1.74,.36,.84,`#ff5fb0`,{at:[0,.26,0]}).box(.6,.26,.5,`#2b3040`,{at:[0,.7,0]}).cyl(.46,.5,.55,`#e9edf5`,{at:[-.1,-.08,.6],rot:[90,0,0],seg:22}).cyl(.38,.38,.05,`#0d1830`,{at:[-.1,-.08,.89],rot:[90,0,0],seg:22}).cyl(.24,.24,.05,`#3c7de0`,{at:[-.1,-.08,.91],rot:[90,0,0],seg:18}).sphere(.08,`#ffffff`,{at:[-.22,.06,.93],glow:2,seg:6}).cyl(.14,.14,.12,`#ff3b30`,{at:[.55,.62,0],seg:12}).done());let r=$(new g(.5,.28),new en);r.position.set(.55,.26,.45),n.add(r);let i=$(new g(9,9),Y({add:!0,occ:.3,u:{uK:{value:0}},side:2,frag:`vec2 q=vUv*2.-1.; vec2 z=abs(q); float r=length(q); col=vec3(.95,.97,1.)*(pow(max(0.,1.-r),4.)*2.5+max(0.,1.-z.x*14.)*max(0.,1.-z.y)+max(0.,1.-z.y*14.)*max(0.,1.-z.x))*uK*2.;`}),9);i.position.set(.55,.26,.6),n.add(i);let a=new Z(`metal`).cyl(.1,.13,3.6,`#e9edf5`,{at:[2.75,.8,-.2],seg:8});r6(a,2.6,{z:-.2});for(let e=0;e<4;e++)a.cyl(.14,.14,.4,`#ff5fb0`,{at:[2.75,-.4+e*.8,-.2],seg:8});t.add(a.done());let o=0;e.on(t=>{n.rotation.set(.16,-.5+.12*Math.sin(t.time),0),e.cue(t,`c`,e.s0)&&(o=1,t.fx.flash(`#ffffff`,.9,.35),t.fx.sound(`shutter`)),!t.riding&&t.time%3<t.dt&&(o=1),o=Math.max(0,o-t.dt*4),i.material.uniforms.uK.value=o,i.visible=o>0,r.material.color.setScalar(.7+o*6)})},drone:e=>{let t=e.at(e.s0+3),n=new R;t.add(n);let r=new Z(`metal`).sphere(.42,`#f2f4f8`,{s:[1.15,.55,1.35],seg:14}).sphere(.17,`#141a2c`,{at:[0,-.26,.36],seg:10}).sphere(.07,`#3cc0ff`,{at:[0,-.28,.5],glow:2.4,seg:8}).sphere(.05,`#ff3b30`,{at:[0,.2,-.5],glow:3,seg:6});for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.rod([0,.05,0],[e*.85,.16,t*.85],.05,`#3a4157`).cyl(.07,.07,.16,`#3a4157`,{at:[e*.85,.22,t*.85]}).torus(.46,.025,t<0?`#3cc0ff`:`#ff7a3c`,{at:[e*.85,.24,t*.85],rot:[90,0,0],seg:20,glow:1.2});n.add(r.done()),n.scale.setScalar(1.3);let i=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,t])=>{let r=new Z(`metal`).box(.86,.02,.08,`#dfe5f2`).done();return r.position.set(e*.85,.31,t*.85),n.add(r),r});e.on(t=>{n.visible=!t.riding||t.rider<e.s0,n.position.set(3.4+.3*Math.sin(t.time*.9),3.6+.25*Math.sin(t.time*1.6),0),n.rotation.set(.1*Math.sin(t.time),.5*Math.sin(t.time*.5)-.4,.08*Math.sin(t.time*1.3)),i.forEach((e,n)=>{e.rotation.y=t.time*38*(n%2?1:-1)}),e.cue(t,`in`)&&t.fx.sound(`ufo`,{rate:1.8,gain:.35})})},blackout:e=>{for(let t of[e.s0,e.s1]){let n=e.at(t),r=new Z(`metal`).box(7.2,.5,.6,`#2a2438`,{at:[0,4.6,0]}).box(7.4,.12,.7,`#ffd45a`,{at:[0,4.3,0]});for(let e of[-3.4,3.4])r.box(.3,6,.4,`#2a2438`,{at:[e,1.5,0]});r6(r,3.4,{y:-1.4}),n.add(r.done());let i=Y({side:2,vert:`float o=smoothstep(4.4,-1.,position.y); p.z+=.13*sin(position.x*9.)+.1*sin(uTime*1.5+position.x*2.)*o;`,frag:`float f=.5+.5*sin(vUv.x*60.); col=mix(vec3(.02,.012,.035),vec3(.13,.05,.17),f*f)*(.7+.5*vUv.y);`});for(let e of[-1,1]){let t=new g(2.1,5.4,36,4);t.translate(e*2.25,1.6,0),n.add($(t,i))}let a=new g(6.6,1.1,60,1);a.translate(0,3.8,.12),n.add($(a,i))}e.on(t=>{if(!t.riding)return;e.cue(t,`in`)&&t.fx.sound(`gulp`,{gain:.6,rate:.7});let n=e.inside(t,3);n>.02&&t.fx.darkness(n)})},shake:e=>{let t=e.at(Math.max(0,e.s0-2)),n=new Z(`metal`);for(let e of[-2.6,2.6]){n.box(.16,3.2,.16,`#4a5063`,{at:[e,.6,0]}).box(1.5,1.5,.1,`#17171d`,{at:[e,2.8,.04]}).box(1.34,1.34,.14,`#ff7a1a`,{at:[e,2.8,.04],glow:1});let t=[0,.3,-.42,.5,-.3,.12,0];for(let r=0;r<6;r++)n.rod([e-.54+r*.18,2.8+t[r],.14],[e-.36+r*.18,2.8+t[r+1],.14],.045,`#17171d`);n.raw(e6(.5,1.2),`metal`,{at:[e,.2,.1]})}r6(n,2.6),t.add(n.done());let r=g4(e,new Z().ball(.22,`#8a8174`,{detail:0}).geometry(),new ii({vertexColors:!0,flatShading:!0}),e.by(1.4,.7),()=>{},{shadow:!0}),i=Array.from({length:r.count},(t,n)=>({s:e.s0+n/r.count*e.len,x:(n%2?1:-1)*e.r(1.5,3.2),k:e.r(.5,1.6),p:e.r(0,6),f:e.r(9,15)})),a=new R,o=new _n,s=new ni,c=i.map(t=>(e.move(a,t.s),a.matrix.clone()));g4(e,new Z().box(1.9,.14,1.2,`#6f675c`,{at:[2.4,-.62,0]}).box(1.9,.14,1.2,`#6f675c`,{at:[-2.4,-.62,0]}).geometry(),new ii({vertexColors:!0,flatShading:!0}),1.25,(t,n)=>{n.rotation.set(e.r(-.05,.05),e.r(-.06,.06),e.r(-.08,.08))},{shadow:!0});let l=new X({n:Math.round(e.len*e.by(.5,1.6)),shape:`smoke`,alpha:.35,init:(t,n)=>{e.pt(e.r(e.s0,e.s1),(t%2?1:-1)*e.r(1.4,3.4),-.5,0,n.p),n.v.set(e.r(-.4,.4),e.r(.5,1.6),e.r(-.4,.4)),n.c.set(`#b7a58c`),n.life=e.r(.9,1.8),n.delay=e.r(0,9),n.size=.4,n.grow=3,n.spin=e.r(-1,1)}});e.add(l.mesh),e.on(t=>{let n=t.riding?n3(t.rider,e.s0-25,e.s0,e.s1+5):.35;l.u.uK.value=n,i.forEach((e,i)=>{let a=Math.abs(Math.sin(t.time*e.f+e.p))*.55*n*e.k;o.position.set(e.x,-.45+a,0),o.rotation.set(t.time*e.f*.3*n+e.p,e.p,0),o.scale.setScalar(e.k),o.updateMatrix(),r.setMatrixAt(i,s.multiplyMatrices(c[i],o.matrix))}),r.instanceMatrix.needsUpdate=!0,e.cue(t,`in`)&&t.fx.sound(`rumble`),e.cue(t,`mid`,(e.s0+e.s1)/2)&&t.fx.sound(`rumble`,{rate:.8})})}},c8=15,l8=(e,t)=>t<0?Math.min(0,t+c8/Math.max(4,Math.abs(e.v))):t;function u8(e,t){if(e>=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e>=t[n][0])return t[n][1]+(t[n-1][1]-t[n][1])*de((e-t[n][0])/(t[n-1][0]-t[n][0]));return t[t.length-1][1]}var d8=e=>({snow:`#93a4b6`,candy:`#a9623c`,desert:`#c07446`,volcano:`#54393b`,space:`#7f7ca2`,jungle:`#7b7558`,horror:`#565b54`})[e.ctx.theme]??`#8b8375`;function f8(e,t,n,r,i=.2){let a=new pn(1,n).toNonIndexed(),o=a.attributes.position,s=new L,c=new Float32Array(o.count*3),l=new O(t),u=new O;a.deleteAttribute(`uv`);let d=e=>1+i*(oi(e.x*1.9+r,e.y*1.9+e.z*1.3)*1.3-.65)+i*.5*(oi(e.z*4.4+r,e.x*4.4-e.y*3.1)-.5);for(let t=0;t<o.count;t++){s.fromBufferAttribute(o,t).normalize();let n=d(s);o.setXYZ(t,s.x*e*n,s.y*e*n,s.z*e*n),u.copy(l).multiplyScalar(.55+.75*(n-1+i)/(i*2||1)),u.toArray(c,t*3)}return a.setAttribute(`color`,new ue(c,3)),a.computeVertexNormals(),a}var p8={chopper:e=>{let t=o6(e.s0,e.s1,4),n=[`#ff7a1a`,`#c9453a`,`#3f78b8`],r=e=>{let t=new Z(`metal`).box(6.4,.09,.62,e,{at:[0,.62,0]}).box(6.4,.09,.62,e,{at:[0,.04,0]}).box(6.4,.56,.1,r4(e,-.12),{at:[0,.33,0]});for(let n of[-2,0,2])t.box(.07,.5,.56,r4(e,-.2),{at:[n,.33,0]});for(let e=0;e<8;e++)t.box(.42,.095,.64,e%2?`#17171d`:`#ffd21f`,{at:[-1.47+e*.42,.035,0],glow:e%2?void 0:1});return t};n.forEach((n,i)=>{let a=t.filter((e,n)=>n%3===i&&n!==t.length-1);if(a.length){let t=new R;m4(e,r(n).geometry(),dy,a.length,(n,r)=>{let i=a[n];return e.move(t,i),r.position.set(e.r(-.3,.3),2.32+e.r(0,.28),0),r.rotation.set(e.r(-.05,.05),e.r(-.22,.22),e.r(0,.05)),t.matrix},{shadow:!0})}}),g4(e,new Z(`metal`).box(.2,5.6,.2,`#5b6172`,{at:[2.95,1.2,0]}).box(.2,5.6,.2,`#5b6172`,{at:[-2.95,1.2,0]}).box(6.6,.2,.2,`#5b6172`,{at:[0,4,0]}).rod([-2.9,3,0],[-1.6,4,0],.05,`#5b6172`).rod([2.9,3,0],[1.6,4,0],.05,`#5b6172`).box(6.1,.16,.2,`#4a5063`,{at:[0,-1.4,0]}).geometry(),dy,4,void 0,{shadow:!0});let i=e.at(e.s1),a=new R;i.add(a);let o=r(`#e8332a`);for(let e of[-2.2,2.2])o.rod([e,.6,0],[e,6,0],.04,`#9aa3b5`);o.sphere(.15,`#ff2a18`,{at:[-1.2,.33,.16],glow:2.6,seg:8}).sphere(.15,`#ff2a18`,{at:[1.2,.33,.16],glow:2.6,seg:8}),a.add(o.done());let s=e.at(Math.max(0,e.s0-5)),c=new Z(`metal`);for(let e of[-2.9,2.9])c.box(.16,3.4,.16,`#4a5063`,{at:[e,.7,0]}),d6(c,e,3,.05);r6(c,2.9),s.add(c.done());let l=i6(`頭上注意`,3.4,.9,{bg:`#ffd21f`,fg:`#17171d`,glow:.9});l.position.set(0,3.7,0),s.add(l,new Z(`metal`).box(3.6,1.1,.1,`#17171d`,{at:[0,3.7,-.08]}).box(6,.12,.12,`#4a5063`,{at:[0,4.35,-.08]}).done()),e.on(n=>{t.forEach((t,r)=>{e.cue(n,`w`+r,t,.03)&&n.fx.sound(`whoosh`,{gain:.55,rate:e.r(.9,1.3)})});let r=e.tta(n,e.s1);a.position.y=2.32+(n.riding?u8(r,[[.55,3.2],[.22,0],[.16,.28],[.08,0]]):.9+.8*Math.sin(n.time*1.3)),a.rotation.z=n.riding?.05*Math.sin(r*40)*n3(r,.3,.2,0):0,e.cue(n,`c`,e.s1,.24)&&(n.fx.sound(`clank`),n.fx.shake(.6,.3),n.fx.burst(e.pt(e.s1,0,3),{count:30,colors:[`#ffd27a`,`#ff9a3c`],speed:5,size:.05,life:.6,glow:3}))})},keyhole:e=>{let t=e.size,n=e.at(e.s0),r=d8(e),i=Math.max(-7,e.ground(e.s0)),a=7+4*t,o=4.5+4*t,s=s=>{let c=new Z,l=[[1.62,i-1],[1.62,.7],[1.45,1.75],[.95,2.45],[.02,2.72]];for(let t=0;t<7;t++){let n=-1.9+t/6*3.8,u=[[.02,a+e.r(-.8,.8)],[o*.45,a+e.r(-1,1)],[o*.85,a*.75+e.r(-.8,.8)],[o+e.r(-.5,.5),a*.4],[o+e.r(-.4,.7),0],[o+.6,i-1]],d=1-.13*Math.abs(t-3);c.extrude([...l.map(([t,n])=>[(t+(1-d)*.6+e.r(0,.14))*s,n+(n>1?(1-d)*.6+e.r(0,.14):0)]),...u.map(([e,t])=>[Math.max(.02,e*d)*s,t>1?t*d:t])],.5628571428571428,r4(r,e.r(-.16,.06)),{at:[0,0,n]})}for(let n=0;n<16;n++){let i=e.r(.12,1.35),l=e.r(.7,1.7)*(.6+t*.4);c.ball(1,r4(r,e.r(-.22,.1)),{at:[s*(o*.72*Math.cos(i)+.8),Math.max(3.3+l,Math.sin(i)*a*.85),(n%2?1:-1)*1.8],s:[l,l*.85,l*.7],rot:[e.r(0,90),e.r(0,90),0],detail:1})}for(let t=0;t<9;t++){let n=e.r(.6,1.3);c.ball(1,r4(r,e.r(-.22,.1)),{at:[s*(1.7+n+e.r(0,o-2.4)),e.r(i,1.6),(t%2?1:-1)*1.85],s:[n,n*.9,n*.7],rot:[e.r(0,90),e.r(0,90),0],detail:1})}let u=new R;return u.add(c.done()),n.add(u),u},c=s(-1),l=s(1),u=new Z;if(e.floating||e.ground(e.s0)<i)for(let t of[-1,1])t3(e,u,e.s0,t*(1.8+o*.45),0,i+.1,o*.62);e.at(e.s0,`up`).add(u.done());let d=new X({n:e.by(14,50),shape:`smoke`,loop:!1,drag:1.4,alpha:.5,init:(t,n)=>{let i=t%2?1:-1;e.pt(e.s0,i*1.6,e.r(-1,5),e.r(.5,2),n.p),e.dir(e.s0,-i*e.r(0,1.2),e.r(-.5,.8),e.r(.5,2.5),n.v),n.c.set(r4(r,.25)),n.life=e.r(.9,1.9),n.delay=e.r(0,.25),n.size=.5,n.grow=3,n.spin=e.r(-1,1)}});e.add(d.mesh),e.on(t=>{let n=e.tta(t),r=t.riding?u8(n,[[1.5,2.6],[.42,0],[.32,.12],[.24,0]]):.7+.7*Math.sin(t.time*.8);c.position.x=-r,l.position.x=r,e.cue(t,`r`,e.s0,1.5)&&t.fx.sound(`rumble`),t.riding&&n<1.5&&n>.35&&t.fx.shake(.18,.1),e.cue(t,`c`,e.s0,.42)&&(d.fire(),t.fx.sound(`boom`,{gain:.8,rate:.8}),t.fx.shake(.9,.4)),e.cue(t,`p`)&&t.fx.sound(`whoosh`,{rate:1.3})}),e.onReset(()=>d.clear())},breakwall:e=>{let t=e.p.mat??0,n=e.at(e.s0);n.updateMatrixWorld(!0);let r=[`#b9a88e`,`#7a5231`,`#dfe6f2`,`#bfe6f6`,`#a9793f`][t],i=new Z(`metal`);for(let e of[-1,1])i.box(.7,7.1,.8,r,{at:[e*3.95,2.2,0]}).box(.95,.35,1.05,r4(r,.2),{at:[e*3.95,5.35+.55,0]}).box(.95,.4,1.05,r4(r,-.15),{at:[e*3.95,-1.15,0]});i.box(7.2,.3,.8,r4(r,-.2),{at:[0,-1.45,0]}).box(8.4,.5,.75,r,{at:[0,5.35+.35,0]}).raw(e6(7.2,.34),`metal`,{at:[0,5.35+.35,.39]}),n.add(i.done());let a=[],o=e.q===0,s,c=dy,l=[`crash`],u=`#c98a6a`,d=.25,f=(e,t,n,r)=>{let i=Math.round(7.2/e),o=Math.round(6.3/t);for(let e=0;e<o;e++)for(let t=0;t<i+(n&&e%2?1:0);t++){let s={x:-3.6+(t+(n&&e%2?0:.5))*(7.2/i),y:-.95+(e+.5)*(6.3/o),w:7.2/i,h:6.3/o};n&&e%2&&(t===0||t===i)&&(s.w/=2,s.x+=(t?-1:1)*s.w*.5),r(s,t,e),a.push(s)}};if(t===0)s=new Z().box(.97,.94,.55,`#ffffff`).geometry(),c=new ii({vertexColors:!0,roughness:.9,flatShading:!0}),f(o?1.2:.9,o?.6:.45,!0,t=>{t.c=r4([`#b5523a`,`#a5452f`,`#c4634a`][Math.floor(e.r(0,3))],e.r(-.12,.08))}),n.add($(new g(7.2,6.3).translate(0,2.2,-.05),new en({color:`#4c423c`,side:2})));else if(t===1){s=new Z().box(.96,1,.16,`#ffffff`).box(.96,.02,.18,`#7a5a3a`,{at:[0,.3,0]}).ball(.05,`#55565c`,{at:[0,.42,.1],detail:0,s:[1,.3,1]}).geometry(),c=gp.solid,u=`#c9a06a`,l=[`crash`,`creak`],f(.6,3.15,!1,(t,n)=>{t.c=r4([`#b98048`,`#a56f3c`,`#c9925a`][n%3],e.r(-.12,.08)),t.r=e.r(-.02,.02),t.z=e.r(-.03,.03)});for(let[e,t]of[[1,.42],[1,-.42],[4.85,0],[-.44999999999999996,0]])for(let n of[-1,1])a.push({x:Math.cos(t)*n*7.2*.235,y:e+(t?.9:0)+Math.sin(t)*n*7.2*.235,w:3.384,h:.42,z:.18,r:t,c:`#8a5a30`})}else if(t===2||t===3){let n=t===3;s=new Z().extrude([[-.5,-.5],[.5,-.38],[.36,.5],[-.42,.4]],n?.8:.07,`#ffffff`).geometry(),u=`#dff6ff`,l=n?[`ice`,`crash`]:[`glass`],c=new ii({vertexColors:!0,transparent:!0,opacity:n?.82:.42,roughness:.06,metalness:.1,emissive:n?`#4fb8e8`:`#8fd8ff`,emissiveIntensity:n?.35:.22,flatShading:!0,side:2,depthWrite:n}),f(n?.9:.8,n?.9:.79,!1,(t,r,i)=>{t.w*=n?1.24:1.08,t.h*=n?1.24:1.08,t.r=n?e.r(-.3,.3):0,t.c=n?r4(`#a9e2f8`,e.r(-.2,.3)):(r+i)%5?`#d9f4ff`:`#ffffff`})}else s=new Z().box(.98,.98,1.1,`#ffffff`).box(.985,.14,1.11,`#e9d2a8`,{at:[0,.12,0]}).box(.2,.2,.02,`#7a5a30`,{at:[.24,-.26,.56]}).box(.12,.2,.02,`#7a5a30`,{at:[-.05,-.26,.56]}).geometry(),c=gp.solid,u=`#d9b27a`,l=[`pop`,`crash`],d=.45,f(1.2,1.05,!1,t=>{t.c=r4([`#c8935a`,`#d3a068`,`#b98549`][Math.floor(e.r(0,3))],e.r(-.08,.08)),t.r=e.r(-.03,.03),t.z=e.r(-.12,.12),t.w*=e.r(.9,1)});let p=new _4(a.length,s,c,-9.8,d),m=new _n,h=new ni,_=new O,v=a.map(e=>(m.position.set(e.x,e.y,e.z??0),m.rotation.set(0,0,e.r??0),m.scale.set(e.w,e.h,1),m.updateMatrix(),h.multiplyMatrices(n.matrix,m.matrix).clone()));v.forEach((e,t)=>{p.set(t,e),p.mesh.setColorAt(t,_.set(a[t].c??`#fff`))}),p.mesh.receiveShadow=!0,e.add(p.mesh);let y=new R;y.matrixAutoUpdate=!1,e.add(y);let b=i6(`通行止め`,3.4,1.1,{bg:`#ffffff`,fg:`#e8232a`,glow:.9});b.position.z=.06,y.add(b,new Z(`metal`).box(3.7,1.4,.1,`#e8232a`).done());let x=new ni().makeTranslation(0,1.75,t===4?.85:.5).premultiply(n.matrix),S=new L,C=new L,w=new L,T=new k,E=new k,D=new L(1,1,1),A=()=>{p.live.fill(0),v.forEach((e,t)=>p.set(t,e)),p.sync(),y.matrix.copy(x),x.decompose(S,T,D),y.visible=!0,j=-1},j=-1;A();let M=n.children.length>1?n.children[1]:null,N=new L,ee=t=>{j=0,M&&(M.visible=!1);let n=e.dir(e.s0,0,0,-1).clone();a.forEach((r,i)=>{let a=Math.hypot(r.x,r.y-1),o=Math.exp(-((a/3.4)**2));p.live[i]=1,e.dir(e.s0,r.x*e.r(1.2,3.4)+e.r(-1,1),(r.y-.4)*e.r(1,2.6)+e.r(0,3.5),0,N),p.vel[i].copy(n).multiplyScalar(t*(.25+o*e.r(.75,1.35))+e.r(0,3)).add(N),p.w[i].set(e.r(-9,9),e.r(-9,9),e.r(-9,9)).multiplyScalar(.5+o),p.floor[i]=p.pos[i].y-r.y+Math.max(-60,e.ground(e.s0))}),C.copy(n).multiplyScalar(t*1.25+3).add(e.dir(e.s0,e.r(-1,1),7,0,N)),w.set(e.r(3,6),e.r(-2,2),e.r(-4,4))};e.on(t=>{if(e.cue(t,`pre`,e.s0,1.2)&&t.fx.sound(`horn`,{gain:.35,rate:1.3}),j<0&&t.riding&&t.s>=e.s0-.4&&e.prev<e.s0+1){ee(t.v);for(let e of l)t.fx.sound(e);t.fx.shake(1.5,.7),t.fx.flash(`#ffffff`,.25,.15),t.fx.burst(e.pt(e.s0,0,1.2,-2),{count:90,colors:[u,r4(u,.4),r4(u,-.3)],size:.12,speed:7,up:3,life:1.1,vel:e.dir(e.s0,0,0,-t.v*.9)})}if(j>=0){j+=t.dt,p.step(t.dt),C.y-=9.8*t.dt,S.addScaledVector(C,t.dt);let e=w.length()*t.dt;T.premultiply(E.setFromAxisAngle(N.copy(w).normalize(),e)),y.matrix.compose(S,T,D),y.matrixWorldNeedsUpdate=!0,y.visible=j<4,!t.riding&&j>4&&(A(),M&&(M.visible=!0))}}),e.onReset(()=>{A(),M&&(M.visible=!0)})},hammer:e=>{let t=e.side,n=e.at(e.s0),r=[t*6.2,1.2,0],i=new Z(`metal`),a=new R;a.position.set(...r),n.add(a);for(let e of[-1.15,1.15])i.box(1.5,4.4,.35,`#5b6480`,{at:[r[0],.2,e]}).cyl(.62,.62,.42,`#ffd21f`,{at:[r[0],r[1],e],rot:[90,0,0],seg:20}).cyl(.3,.3,.55,`#2c3144`,{at:[r[0],r[1],e],rot:[90,0,0],seg:12});i.box(3.2,.7,3.4,`#3d4358`,{at:[r[0],-2,0]}).raw(e6(3.2,.5),`metal`,{at:[r[0],-1.9,1.72]}),n.add(i.done());let o=e.at(e.s0,`up`),s=new Z;e.floating||e.ground(e.s0,r[0])<-9?t3(e,s,e.s0,r[0],0,-2.2,2.7):(e3(e,s,e.s0,r[0]-1,-2.2,{r:.3}),e3(e,s,e.s0,r[0]+1,-2.2,{r:.3})),o.add(s.done());let c=new Z(`metal`),l=-t*6.2;c.rod([t*1.6,0,0],[l,0,0],.26,`#8a5a30`).box(1.6,1.2,1.5,`#3d4358`,{at:[t*1.9,0,0]});for(let e of[.25,.5,.72])c.cyl(.32,.32,.3,`#ffd21f`,{at:[l*e,0,0],rot:[0,0,90],seg:12});c.cyl(1.3,1.3,2.4,`#8d97ad`,{at:[l,0,0],seg:20}).cyl(1.45,1.45,.5,`#e8332a`,{at:[l,-1,0],seg:20}).cyl(1.45,1.45,.5,`#e8332a`,{at:[l,1,0],seg:20}).cyl(1.36,1.36,.12,`#ffd21f`,{at:[l,-.62,0],seg:20}).cyl(1.36,1.36,.12,`#ffd21f`,{at:[l,.62,0],seg:20}).box(1.4,.24,.06,`#17171d`,{at:[l,0,1.3]}).cyl(1.25,1.25,.06,`#c9d2e4`,{at:[l,-1.27,0],seg:20});for(let e=0;e<8;e++){let t=e/8*I;c.ball(.12,`#ffd21f`,{at:[l+Math.cos(t)*1.42,-1,Math.sin(t)*1.42],detail:1})}a.add(c.done());let d=$(new u(.78,1,48).rotateX(-Math.PI/2),Y({blend:!0,side:2,u:{uK:{value:0}},frag:`col=vec3(1.,.95,.85); a=uK*.7*(.5+.5*vn(vUv*14.));`}),6);d.position.y=.25,n.add(d);let f=9,p=new X({n:e.by(14,50),shape:`smoke`,loop:!1,drag:2,alpha:.6,init:(t,n)=>{let r=e.r(0,I);e.pt(e.s0,Math.cos(r),0,Math.sin(r),n.p),e.dir(e.s0,Math.cos(r)*e.r(4,9),e.r(.2,2.5),Math.sin(r)*e.r(4,9),n.v),n.c.set(`#d9cdb8`),n.life=e.r(.5,1.1),n.size=.45,n.grow=3,n.spin=e.r(-2,2)}});e.add(p.mesh),e.on(n=>{let r=l8(n,e.tta(n)),i=n.riding?u8(r,[[1.6,62],[1.05,84],[.62,-5],[.56,3],[.5,-4],[.4,-4],[.12,52],[0,74]]):u8((99999-n.time)%3.4,[[3.4,78],[2.2,84],[1.8,-4],[1.3,-4],[0,78]]);a.rotation.z=-t*(i*Math.PI)/180,e.cue(n,`a`,e.s0,1)&&n.fx.sound(`whoosh`,{rate:.6});let o=e.cue(n,`b`,e.s0,.62);o&&(n.fx.sound(`hammer`),n.fx.sound(`boom`,{gain:.6}),n.fx.shake(1.3,.5)),(o||pb(n,3.4,1.8))&&(f=0,p.fire()),f+=n.dt,d.visible=f<.45,d.scale.setScalar(1.4+f*13),d.material.uniforms.uK.value=Math.max(0,1-f*2.2)}),e.onReset(()=>{f=9,p.clear()})},pendulum:e=>{let t=e.p.n??3,n=Array.from({length:t},(t,n)=>Math.min(e.track.length-1,e.s0+n*6.5)),r=[];for(let e=0;e<=18;e++){let t=-2.62+e/18*2.1;r.push([Math.cos(t)*2.35,Math.sin(t)*2.05])}for(let e=0;e<=10;e++){let t=-.75-e/10*1.64;r.push([Math.cos(t)*1.9,.35+Math.sin(t)*.95])}let i=[];for(let e=0;e<=18;e++){let t=-2.62+e/18*2.1;i.push([Math.cos(t)*2.37,Math.sin(t)*2.07])}for(let e=18;e>=0;e--){let t=-2.62+e/18*2.1;i.push([Math.cos(t)*2.16,Math.sin(t)*1.8])}let a=new Z(`metal`).cyl(.17,.21,6.5,`#8d97ad`,{at:[0,-3.25,0],seg:10}).extrude(r,.24,`#aeb8cc`,{at:[0,-6.9+1.55,0]}).extrude(i,.3,`#ff4a36`,{at:[0,-6.9+1.55,0],glow:1.25}).cyl(.34,.34,.9,`#ffd21f`,{at:[0,-5.95,0],seg:10}).cyl(.42,.42,1,`#3d4358`,{rot:[90,0,0],seg:14}).ball(.42,`#e9e2cf`,{at:[0,-5.15,.16],detail:2,s:[1,1,.7]}).sphere(.1,`#ff2a18`,{at:[.15,-6.9+1.8,.44],glow:2.6,seg:6}).sphere(.1,`#ff2a18`,{at:[-.15,-6.9+1.8,.44],glow:2.6,seg:6}).box(.3,.16,.3,`#e9e2cf`,{at:[0,-5.48,.24]}).geometry(),o=new Z(`metal`);for(let e of[-1,1])for(let t of[-.9,.9])o.rod([e*.4,8.700000000000001,0],[e*5.6,-1.6,t],.17,`#4d556e`).box(.5,.3,.5,`#2c3144`,{at:[e*5.6,-1.7,t]});for(let e of[-1,1])o.rod([e*5.6,-1.6,-.9],[e*5.6,-1.6,.9],.1,`#4d556e`).rod([e*3,4.2,-.48],[e*3,4.2,.48],.08,`#4d556e`);o.rod([-5.6,-1.65,0],[5.6,-1.65,0],.16,`#4d556e`).box(1.5,.8,1.2,`#2c3144`,{at:[0,8.75,0]});let s=o.geometry(),c=new R;m4(e,s,dy,t,t=>(e.move(c,n[t]),c.matrix),{shadow:!0});let l=n.map(t=>{let n=e.at(t),r=new R;r.position.y=8.4,n.add(r);let i=$(a,dy);i.castShadow=!0,r.add(i);let o=$(new u(5.2,7.300000000000001,24,1,-Math.PI/2,.55),Y({add:!0,side:2,u:{uK:{value:0}},frag:`vec2 q=vUv-.5; float an=atan(q.x,-q.y); col=vec3(1.,.55,.45)*uK*max(0.,1.-an/.55)*.4;`}),7);return r.add(o),{a:r,tr:o,prev:0}});e.floating||n.forEach(t=>{let n=e.at(t,`up`),r=new Z;for(let n of[-5.6,5.6])e3(e,r,t,n,-1.8,{r:.24,color:`#4d556e`});n.add(r.done())}),e.on(t=>{l.forEach((r,i)=>{let a=i%2?-1:1,o=l8(t,e.tta(t,n[i])),s=Math.PI*.95,c=t.riding?a*.98*Math.cos(s*o):.98*Math.sin(t.time*1.9+i*.9),l=(c-r.prev)/Math.max(.001,t.dt);r.prev=c,r.a.rotation.z=c,r.tr.material.uniforms.uK.value=Math.min(1,Math.abs(l)/2.6),r.tr.scale.x=l>0?-1:1,e.cue(t,`w`+i,n[i],.56)&&t.fx.sound(`whoosh`,{at:e.pt(n[i],0,1),rate:.75}),e.cue(t,`x`+i,n[i],.02)&&(t.fx.sound(`saw`,{gain:.35,rate:1.4}),t.fx.shake(.25,.2))})})},press:e=>{let t=e.at(e.s0),n=new Z(`metal`);for(let e of[-1,1])for(let t of[-2.6,2.6])n.box(.7,10.4,.7,`#4d556e`,{at:[e*3.7,3.6,t]}).box(.9,.5,.9,`#ffd21f`,{at:[e*3.7,-1.4,t]}).cyl(.16,.16,9,`#dfe5f2`,{at:[e*3.05,3.6,t*.86],seg:10});n.box(8.6,1.5,6.4,`#3d4358`,{at:[0,9.2,0]}).raw(e6(8.6,.6),`metal`,{at:[0,8.9,3.22]}).raw(e6(8.6,.6),`metal`,{at:[0,8.9,-3.22],rot:[0,180,0]}).box(8,.4,5.9,`#3d4358`,{at:[0,-1.55,0]}).cyl(.9,.9,1,`#e8332a`,{at:[-2.2,10.3,0],seg:16}).cyl(.9,.9,1,`#e8332a`,{at:[2.2,10.3,0],seg:16}),t.add(n.done());let r=new R;t.add(r);let i=new Z(`metal`).box(6,1.1,5.4,`#8d97ad`,{at:[0,.75,0]}).box(6.1,.35,5.5,`#e8332a`,{at:[0,.35,0]}).raw(e6(6,.5),`metal`,{at:[0,.95,2.72]}).raw(e6(6,.5),`metal`,{at:[0,.95,-2.72],rot:[0,180,0]}).cyl(1.05,1.05,7,`#c9d2e4`,{at:[0,4.6,0],seg:20}).cyl(1.3,1.3,.5,`#4d556e`,{at:[0,1.4,0],seg:20});for(let e=-3;e<=3;e++)for(let t=-2;t<=2;t++)i.cone(.26,.42,`#c9d2e4`,{at:[e*.82,0,t*1.05],rot:[180,0,0],seg:4});r.add(i.done());let a=$(new Z().sphere(.2,`#ff2a18`,{at:[-2.6,1,2.8],glow:1,seg:8}).sphere(.2,`#ff2a18`,{at:[2.6,1,2.8],glow:1,seg:8}).sphere(.2,`#ff2a18`,{at:[-3.7,7.6,3],glow:1,seg:8}).sphere(.2,`#ff2a18`,{at:[3.7,7.6,3],glow:1,seg:8}).geometry(),new en({vertexColors:!0}));t.add(a);let o=e.at(e.s0,`up`),s=new Z;for(let t of[-1,1])for(let n of[-2.6,2.6])e3(e,s,e.s0,t*3.7,-1.6,{z:n,r:.3,color:`#4d556e`});o.add(s.done());let c=new X({n:e.by(14,50),shape:`smoke`,loop:!1,drag:2.4,alpha:.55,init:(t,n)=>{let r=t%2?1:-1;e.pt(e.s0,r*3,e.r(1.8,3.4),e.r(-2.6,2.8),n.p),e.dir(e.s0,r*e.r(2,7),e.r(-.4,1.5),e.r(0,4),n.v),n.c.set(`#eef2f7`),n.life=e.r(.6,1.4),n.delay=e.r(0,.12),n.size=.4,n.grow=3.4,n.spin=e.r(-2,2)}});e.add(c.mesh),e.on(t=>{let n=e.tta(t),i=l8(t,n);r.position.y=t.riding?u8(i,[[1.7,6.2],[1.35,6.5],[1.12,.45],[.92,.45],[.45,6],[.3,6],[.07,2.52],[.03,2.67],[0,2.55],[-.5,6.2]]):u8((99999-t.time)%3.6,[[3.6,6.2],[2.2,6.4],[1.9,.5],[1.4,.5],[0,6.2]]),a.material.color.setScalar(Math.floor(t.time*7)%2?3.4:.3),e.cue(t,`a`,e.s0,1.12)&&(c.fire(),t.fx.sound(`hammer`),t.fx.sound(`steam`,{gain:.6}),t.fx.shake(1,.4)),e.cue(t,`c`,e.s0,.3)&&(t.fx.darkness(.25),t.fx.sound(`whoosh`,{rate:.7})),e.cue(t,`b`,e.s0,.07)&&(c.fire(),t.fx.sound(`hammer`,{rate:1.15}),t.fx.sound(`clank`),t.fx.shake(1.2,.45),t.fx.burst(e.pt(e.s0,0,3.4),{count:46,colors:[`#ffd27a`,`#ff9a3c`],speed:7,size:.05,life:.6,glow:3})),pb(t,3.6,1.7)&&c.fire(),t.riding&&Math.abs(n)<.12&&t.fx.darkness(.45)}),e.onReset(()=>c.clear())},saw:e=>{let t=e.p.n??2,n=Array.from({length:t},(t,n)=>Math.min(e.track.length-1,e.s0+n*7)),r=2.35,i=new Z(`metal`),a=[];for(let e=0;e<26;e++){let t=e/26*I,n=(e+.72)/26*I;a.push([Math.cos(t)*r*.86,Math.sin(t)*r*.86],[Math.cos(n)*r,Math.sin(n)*r],[Math.cos(n+.03)*r*.88,Math.sin(n+.03)*r*.88])}i.extrude(a,.09,`#c3ccdd`).cyl(r*.62,r*.62,.13,`#8d97ad`,{rot:[90,0,0],seg:28}).cyl(r*.34,r*.34,.24,`#e8332a`,{rot:[90,0,0],seg:20}).cyl(.2,.2,.5,`#ffd21f`,{rot:[90,0,0],seg:10});for(let e=0;e<6;e++){let t=e/6*I;i.cyl(.17,.17,.2,`#2c3144`,{at:[Math.cos(t)*r*.48,Math.sin(t)*r*.48,0],rot:[90,0,0],seg:10})}for(let e=0;e<3;e++){let t=e/3*I;i.box(r*.32,.12,.15,`#ffd21f`,{at:[Math.cos(t)*r*.72,Math.sin(t)*r*.72,0],rot:[0,0,t*180/Math.PI]})}let o=i.geometry(),s=Y({add:!0,occ:.12,side:2,frag:`float r=length(vUv-.5)*2.; col=vec3(1.,.72,.45)*(smoothstep(.9,.97,r)*smoothstep(1.,.98,r)*.9+smoothstep(.4,.95,r)*step(r,1.)*.10);`}),c=n.map((t,n)=>{let i=n%2?-1:1,a=e.at(t),c=new R,l=new R;a.add(c),c.add(l);let u=$(o,dy);u.castShadow=!0,l.add(u);let d=$(new ne(r*1.02,40),s,7);d.position.z=.08,c.add(d),c.add(new Z(`metal`).box(.6,.6,3,`#4d556e`,{at:[0,0,-1.2]}).box(1.3,1.5,1.1,`#3d4358`,{at:[0,0,-1.5]}).box(1,.2,.2,`#ffd21f`,{at:[0,.5,-.9]}).box(.4,3.2,.4,`#4d556e`,{at:[0,-1.4,-1.5]}).done()),c.position.y=1.3,a.add(new Z(`metal`).box(11.6,.26,.3,`#3d4358`,{at:[0,-1.75,-1.5]}).box(11.6,.1,.44,`#ffd21f`,{at:[0,-1.6,-1.5]}).box(.6,1.2,.8,`#e8332a`,{at:[i*5.9,-1.3,-1.5]}).box(.6,1.2,.8,`#e8332a`,{at:[-i*5.9,-1.3,-1.5]}).done());let f=e.at(t,`up`),p=new Z;for(let n of[-5.4,5.4])e3(e,p,t,n,-1.85,{z:-1.5,r:.22,color:`#4d556e`});f.add(p.done());let m=new X({n:e.by(24,60),shape:`streak`,grav:-12,len:.045,glow:3,follow:!0,init:(t,n)=>{n.p.set(e.r(-.15,.15),-2.7,-.2),n.v.set(e.r(2,11)*-i,e.r(1,7),e.r(-1,3)),n.c.set(e.rnd()<.5?`#ffc060`:`#ffe6a8`),n.life=e.r(.25,.6),n.delay=e.r(0,9),n.size=.03}});return c.add(m.mesh),{c,b:l,e:i}});e.on(t=>{c.forEach((r,i)=>{let a=l8(t,e.tta(t,n[i])),o=Math.PI*1.05,s=t.riding?r.e*4.1*Math.cos(o*Math.min(a,6)):r.e*4.1*Math.sin(t.time*1.4+i*1.3);r.c.position.x=s,r.b.rotation.z=-r.e*t.time*21,e.cue(t,`a`+i,n[i],.75)&&t.fx.sound(`saw`,{at:e.pt(n[i],0,1.2)}),e.cue(t,`b`+i,n[i])&&(t.fx.sound(`whoosh`,{rate:1.4,gain:.5}),t.fx.shake(.3,.2))})})},boulder:e=>{let t=e.r(0,1)<.5?-1:1,n=d8(e),r=Math.min(e.track.length-1,e.s0+7),i=e.at(r,`up`),a=new Z,o=t*5.4;t3(e,a,r,o+t*.4,0,3.2,3),a.rod([o-t*2.4,.8000000000000003,.4],[o-t*2,4.4,.2],.16,`#8a5a30`).rod([o-t*2.6,1.4000000000000001,-.8],[o-t*2,4.2,-.5],.14,`#7a4a28`),e.ground(r,o)>2.2&&a.ball(2.6,n,{at:[o,.6000000000000001,0],detail:1}),i.add(a.done());let s=new R;s.matrixAutoUpdate=!1,e.add(s);let c=$(f8(2.7,r4(n,.06),e.by(2,4),e.r(0,50),.22),new ii({vertexColors:!0,roughness:.95,flatShading:!0}));c.castShadow=c.receiveShadow=!0,s.add(c);let l=new X({n:e.by(16,60,110),shape:`smoke`,alpha:.5,drag:1,follow:!0,init:(t,r)=>{r.p.set(e.r(-1.6,1.6),-2.5,e.r(-1,1.5)),r.v.set(e.r(-2.4,2.4),e.r(.6,3),e.r(1,8)),r.c.set(r4(n,.35)),r.life=e.r(.4,1),r.delay=e.r(0,9),r.size=.45,r.grow=3,r.spin=e.r(-2,2)}});s.add(l.mesh);let u=new _4(e.by(16,36),new Z().ball(.22,`#ffffff`,{detail:0}).geometry(),gp.solid),d=new O;for(let t=0;t<u.n;t++)u.mesh.setColorAt(t,d.set(r4(n,e.r(-.2,.15))));u.mesh.visible=!1,e.add(u.mesh);let f=new L,p=new L,m=new L,h=0,g=NaN,_=0,v=(e,t)=>t*Math.sqrt(Math.max(0,Math.sin(Math.PI*sn(e,0,1)))),y=(t,n)=>{u.mesh.visible=!0;let r=e.dir(Math.min(e.track.length,e.s0+5),0,0,-1,p);for(let i=0;i<u.n;i++)u.live[i]=1,u.pos[i].copy(t).add(new L(e.r(-1.5,1.5),e.r(-1,1),e.r(-1.5,1.5))),u.vel[i].set(e.r(-7,7),e.r(2,9),e.r(-7,7)).addScaledVector(r,n),u.w[i].set(e.r(-9,9),e.r(-9,9),0),u.scale[i].setScalar(e.r(.4,1.6)),u.floor[i]=t.y-30};e.on(n=>{let i=r,a=o,d=5.9-.1,b=Math.max(8,n.v),x=n.rider-e.s0,S=sn(b*1.35,22,e.len*.55),C=Math.min(18,e.len*.3);if(l.u.uAmt.value=0,!n.riding)i=e.s0+n.time*9%Math.max(20,e.len),a=0,d=2.85+Math.abs(Math.sin(n.time*3))*.5,l.u.uAmt.value=.8,_=0;else if(_===3)m.y-=14*n.dt,f.addScaledVector(m,n.dt),h+=n.dt*5;else if(x<0){let r=r3(e.tta(n),1.4,.2);a-=t*r*1.2,c.rotation.z=Math.sin(n.time*17)*.03*r,_=0,e.cue(n,`ru`,e.s0,1.4)&&(n.fx.sound(`rumble`),n.fx.sound(`creak`))}else{let s=x/C,c=(x-(e.len-S))/S,u=-18.3;s<1?(u=ln.lerp(r-e.s0,u,s),a=o*(1-de(s*2.6)),d=2.8000000000000003+v(s,6.6)):c<0?(a=Math.sin(x*.13)*.4,d=2.8000000000000003+Math.abs(Math.sin(x*.21))*.8,l.u.uAmt.value=1):(u=ln.lerp(u,27,c),a=-t*5.5*de((c-.8)/.2),d=2.8000000000000003+(c<.8?v(c/.8,7):Math.abs(Math.sin((c-.8)*16))*.8-4*de((c-.86)/.14)),l.u.uAmt.value=+(c>.78)),i=sn(n.rider+u,0,e.track.length),e.cue(n,`h1`,e.s0,0)&&(n.fx.sound(`boom`,{rate:.7}),n.fx.shake(.8,.5),y(f,0)),e.cue(n,`h2`,e.s0+C)&&(n.fx.sound(`boom`,{rate:.6}),n.fx.shake(1.1,.6)),s>1&&x<e.len&&(n.fx.shake(.28,.1),e.cue(n,`ro`,e.s0+C+3)&&n.fx.sound(`rumble`,{gain:1.2,rate:.8})),e.cue(n,`h3`,e.s1-S*.62)&&(n.fx.sound(`whoosh`,{rate:.5}),n.fx.darkness(.4)),e.cue(n,`h4`,e.s1-S*.2)&&(n.fx.sound(`boom`),n.fx.shake(1.3,.6),y(f,b)),x>e.len&&(_=3,e.dir(i,-t*6,1,0,m).addScaledVector(e.dir(i,0,0,-1,p),b*.7),n.fx.sound(`crash`,{gain:.6,delay:.7}))}_!==3&&(e.pt(i,a,d,0,f),g===g&&Math.abs(i-g)<30&&(h+=(i-g)/2.7),g=i),e.move(s,sn(i,0,e.track.length)),s.matrix.setPosition(f),s.matrixWorldNeedsUpdate=!0,c.rotation.x=-h,u.step(n.dt)}),e.onReset(()=>{_=0,g=NaN,h=0,u.mesh.visible=!1,u.live.fill(0)})},meteor:e=>{let t=e.p.n??5,n=f8(1,`#4a3a38`,e.by(1,2),7,.3),r=Y({vc:!0,pars:`varying vec3 vS;`,vert:`vS=position;`,frag:`float n=abs(vn(vS.xy*2.6+vS.z*1.7)-.5); float c=smoothstep(.13,.0,n); float l=.35+.65*max(0.,vN.y*.5+.5); col=vC*l+vec3(1.,.28,.03)*(c*2.1+.12);`}),i=new A(1.25,9,14,8,!0);i.translate(0,4.6,0);let a=new L(0,1,0),o=Array.from({length:t},(o,s)=>{let c=Math.min(e.track.length-1,e.s0+(s+.5)/t*e.len),l=s%2?-1:1,u=l*e.r(5.2,9.5),d=e.at(c,`up`),f=e.ground(c,u),p=f<-14?-3:f,m=e.r(1,1.7),h=new L(u,p+.2,0),g=new L(u+l*e.r(4,26),p+62,-e.r(8,40)),_=h.clone().sub(g).normalize(),v=new R;d.add(v);let y=$(n,r);y.scale.setScalar(m);let b=_y({rep:5,speed:2.2,gain:1,card:!1}),x=$(i,b,8);x.scale.set(m,m*1.15,m),x.quaternion.setFromUnitVectors(a,_.clone().negate()),v.add(y,x);let S=r8(),C=$(new pn(1,e.by(6,10)),S,8);C.position.copy(h),C.position.y+=1,C.visible=!1,C.frustumCulled=!1,d.add(C);let w=new Z;for(let t=0;t<11;t++){let n=t/11*I,r=2.3*m+e.r(-.2,.4);w.ball(1,r4(`#4a3a38`,e.r(-.2,.15)),{at:[u+Math.cos(n)*r,p+.1,Math.sin(n)*r],s:[e.r(.5,1),e.r(.4,.9),e.r(.5,1)],rot:[e.r(0,90),e.r(0,90),0],detail:1})}w.cyl(2.1*m,2.3*m,.2,`#ff5a1a`,{at:[u,p+.08,0],glow:1.5,seg:14}).ball(m*.95,`#3a2c2c`,{at:[u,p+.3,0],detail:1});let T=w.done();return T.visible=!1,d.add(T),f<-14&&(T.position.y=1e4),{s:c,m:d,M:v,r:y,f:x,fb:C,mt:S,cr:T,from:g,to:h,size:m,age:99,P:new L().copy(h).applyMatrix4(d.matrix),axis:new L(e.r(-1,1),e.r(-1,1),e.r(-1,1)).normalize()}}),s=e.by(10,20),c=o.map(t=>{let n=new X({n:e.by(30,70),shape:`streak`,loop:!1,grav:-14,len:.05,glow:3.2,init:(n,r)=>{r.p.copy(t.P),r.v.set(e.r(-1,1),e.r(.2,1.3),e.r(-1,1)).normalize().multiplyScalar(e.r(7,22)),r.c.set(e.rnd()<.5?`#ff9a3a`:`#ffd27a`),r.life=e.r(.5,1.4),r.size=e.r(.05,.09)}});return e.add(n.mesh),n}),l=o.map(t=>{let n=new X({n:s,shape:`smoke`,loop:!1,drag:1.4,alpha:.7,init:(n,r)=>{r.p.copy(t.P),r.v.set(e.r(-5,5),e.r(2,9),e.r(-5,5)),r.c.set(`#5a4c46`).multiplyScalar(e.r(.6,1.2)),r.life=e.r(1.2,2.6),r.delay=e.r(.1,.3),r.size=1,r.grow=3,r.spin=e.r(-.6,.6)}});return e.add(n.mesh),n});e.on(t=>{o.forEach((n,r)=>{let i=(t.time*.4+.1+r*.37)%1,a=t.riding?e.tta(t,n.s)-.62:0,o=t.riding?1-a/1.35:i;e.cue(t,`f`+r,n.s,1.42)&&t.fx.sound(`whoosh`,{at:n.P,rate:.5}),e.cue(t,`h`+r,n.s,.62)&&(n.age=0,c[r].fire(),l[r].fire(),t.fx.sound(`boom`,{at:n.P}),t.fx.flash(`#ff9a4a`,.28,.2),t.fx.shake(1.1,.6),t.fx.burst(n.P,{count:30,colors:[`#5a4a42`,`#ff9a3c`],size:.2,speed:11,up:7,life:1.5,glow:1.6})),n.M.visible=o>0&&o<1&&(!t.riding||n.age>3),n.M.visible&&(t.riding?n.M.position.lerpVectors(n.from,n.to,o):n.M.position.copy(n.from).sub(n.to).setLength(16*(1-o)).add(n.to),n.r.quaternion.setFromAxisAngle(n.axis,t.time*5)),t.riding&&o>=1&&n.age>98&&(n.age=98),n.age+=t.dt;let s=n.age/.9;n.fb.visible=s<1,s<1&&(n.mt.u.uT.value=s,n.fb.scale.setScalar(n.size*3.2*(.3+.9*(1-Math.exp(-s*7))))),n.cr.visible=!t.riding||n.age<90}),e.cue(t,`in`,e.s0,1.8)&&t.fx.sound(`rumble`,{gain:.7}),t.riding&&t.rider>e.s0-15&&t.rider<e.s1&&t.fx.tint(`#ff5a2a`,.07,.2)}),e.onReset(()=>{o.forEach(e=>{e.age=99}),c.forEach(e=>e.clear()),l.forEach(e=>e.clear())})},express:e=>{let t=e.dir(e.s0,1,0,0).y,n=e.dir(e.s0,0,0,-1).y,r=Math.abs(t)*1.6+Math.abs(n)*1.6,i=r>.22,a=e.dir(e.s0,0,1,0).y<.8,s=e.at(e.s0,a?`rail`:`up`),c=new R;i&&(c.position.y=a?4.2:3.5+r*1.4),s.add(c);let l=e.r(0,1)<.5?1:-1,u=new Z(`metal`),d=new Z(`metal`);for(let e of[-.95,.95])u.box(68,.16,.14,`#b8c0d0`,{at:[0,.06,e]});for(let e=0;e<46;e++){let t=-33.3+e*1.5;(i||Math.abs(t)>1.5)&&u.box(.42,.18,3,`#6b4a30`,{at:[t,-.08000000000000002,0]})}for(let e of[-1.2,1.2])u.box(68,.5,.3,`#7d8699`,{at:[0,-.55,e]});if(!i)for(let e of[-1.6,1.6])u.box(1.3,.1,3.6,`#4a4d57`,{at:[e,.02,0]});for(let t of[-30,-20,-10,10,20,30])a||e3(e,d,e.s0,t,-.8+c.position.y,{r:.3,color:`#7d8699`}),u.box(.7,.4,3.2,`#7d8699`,{at:[t,-.95,0]});s.add(d.done());let f=e=>{let t=new Z(`metal`);t.cyl(.11,.13,5,`#17171d`,{at:[0,1.4,0],seg:8});for(let e=0;e<6;e++)t.cyl(.125,.125,.4,e%2?`#ffd21f`:`#17171d`,{at:[0,-.9+e*.4,0],seg:8});t.box(2,.3,.08,`#ffd21f`,{at:[0,4.1,.05],rot:[0,0,40]}).box(2,.3,.08,`#ffd21f`,{at:[0,4.1,.08],rot:[0,0,-40]}).box(.5,.31,.09,`#17171d`,{at:[.45,4.48,.06],rot:[0,0,40]}).box(.5,.31,.09,`#17171d`,{at:[-.45,4.48,.09],rot:[0,0,-40]}).box(1.5,.12,.1,`#17171d`,{at:[0,3,0]});for(let e of[-.55,.55])t.cyl(.36,.36,.1,`#17171d`,{at:[e,3,.05],rot:[90,0,0],seg:18});let n=t.done();return n.position.set(e*2.9,0,3.4),n};i||c.add(f(1),f(-1)),c.add(u.done());let p=(i?[]:[0,1]).map(e=>{let t=$(n6([-1,1].map(t=>new ne(.27,16).translate(t*2.9+(e?.55:-.55),3,3.51))),new en);return c.add(t),t.material}),m=(i?[]:[-1,1]).map(e=>{let t=new R;t.position.set(e*2.9,.55,3.55);let n=new Z(`metal`).box(.4,.5,.4,`#3d4358`);for(let t=0;t<6;t++)n.box(.3,.13,.1,t%2?`#17171d`:`#ffd21f`,{at:[-e*(.2+t*.3),0,0]});return t.add(n.done()),c.add(t),{o:t,e}}),h=new R;c.add(h);let g=new Z(`metal`),_=(e,t,n)=>{let r=[[-1.42,.15],[-1.5,1.2],[-1.42,2.5],[-1.05,3.35],[0,3.6],[1.05,3.35],[1.42,2.5],[1.5,1.2],[1.42,.15]],i=[],a=[],s=[],c=n?14:1,l=new O,u=t-e;for(let t=0;t<=c;t++){let o=t/c,s=n?n>0?o:1-o:0,d=sn((s-.35)/.65,0,1),f=1-.8*d**2.1,p=1-.62*d**2.6;for(let[t,n]of r)i.push(e+u*o,.24+(n-.15)*f,t*p),l.set(n<.7?`#24304f`:`#ffffff`),a.push(l.r,l.g,l.b)}let d=r.length;for(let e=0;e<c;e++)for(let t=0;t<d-1;t++){let n=e*d+t;s.push(n,n+d,n+1,n+1,n+d,n+d+1)}let f=new o;f.setAttribute(`position`,new st(i,3)),f.setAttribute(`color`,new st(a,3)),f.setIndex(s);let p=f.toNonIndexed();return p.computeVertexNormals(),p};for(let e=0;e<4;e++){let t=e*13.35,n=e===0?-1:+(e===3);g.raw(_(t,t+13,n),`solid`);let r=n===-1?5.5:.5,i=n===1?7.5:12.5;for(let e of[-1,1]){g.box(i-r,.16,.04,`#e8232a`,{at:[t+(r+i)/2,1.35,e*1.5]}).box(i-r,.07,.04,`#ffb020`,{at:[t+(r+i)/2,1.18,e*1.505]});for(let n=0;n*1.3<i-r-.9;n++)g.box(.95,.75,.05,`#ffe9b0`,{at:[t+r+.7+n*1.3,2.2,e*1.45],rot:[e*-4,0,0],glow:1.5})}if(g.box(12,.5,2.4,`#2a2f40`,{at:[t+6.5,.16999999999999998,0]}).box(.36,2.4,2,`#2a2f40`,{at:[t+13+.17,1.7,0]}),n){let e=n>0?t+13:t;g.box(1.9,.7,1.6,`#17203a`,{at:[e-n*4.1,3,0],rot:[0,0,-n*16],glow:1});for(let t of[-.45,.45])g.sphere(.17,n>0?`#fff6d8`:`#ff3020`,{at:[e-n*.25,.85,t],glow:3.4,seg:8})}}let v=g.build({materials:{solid:new ii({vertexColors:!0,roughness:.3,metalness:.05,side:2}),metal:dy}});h.add(v),h.scale.x=l;let y=$(new A(2.4,20,18,1,!0).rotateZ(Math.PI/2).translate(63,1,0),Y({add:!0,occ:0,side:2,frag:`vec3 V=normalize(cameraPosition-vW); col=vec3(1.,.93,.7)*vUv.y*vUv.y*pow(abs(dot(V,normalize(vN))),1.5)*.35;`}),8);h.add(y),e.on(t=>{let n=t.riding?e.tta(t):1.6-t.time%7,r=2+(.17-n)*46;h.position.x=l*r,h.visible=r<160&&r+53.4>-190;let i=!t.riding||n<3.2&&n>-.4,a=Math.floor(t.time*3.2)%2;p.forEach((e,t)=>e.color.set(`#ff2a18`).multiplyScalar(i&&a===t?3.6:.18));let o=t.riding?r3(n,3.2,2.2)*r3(n,.02,.32):.5+.5*Math.sin(t.time);for(let e of m)e.o.rotation.z=-e.e*(1-o)*1.35;for(let n=0;n<7;n++)e.cue(t,`b`+n,e.s0,3.1-n*.4)&&t.fx.sound(`bell`,{gain:.6,rate:n%2?1.25:1.4,at:e.pt(e.s0,2.9,3)});e.cue(t,`h`,e.s0,1.5)&&t.fx.sound(`horn`,{at:e.pt(e.s0,-l*20,2)}),t.riding&&n<1.3&&n>.1&&t.fx.shake(.2,.1),e.cue(t,`r`,e.s0,1.2)&&t.fx.sound(`rumble`,{rate:1.4}),e.cue(t,`p`,e.s0,.08)&&(t.fx.sound(`whoosh`,{gain:1.2}),t.fx.shake(.7,.4),t.fx.burst(e.pt(e.s0,l*2,.6),{count:30,colors:[`#ffd27a`,`#ffffff`],speed:6,size:.05,life:.5,glow:3,vel:e.dir(e.s0,l*18,0,0)}))})},cannon:e=>{let t=e.side,n=e.p.n??3,r=Array.from({length:n},(t,n)=>Math.min(e.track.length-1,e.s0+n*5.5)),i=new Z(`metal`).lathe([[.02,-1.5],[.34,-1.45],[.5,-1.1],[.62,-.8],[.6,.2],[.5,1.2],[.47,1.9],[.62,2],[.62,2.3],[.4,2.34],[.36,1.6]],`#343a4d`,{seg:20}).torus(.62,.08,`#ffd45a`,{at:[0,-.35,0],rot:[90,0,0],seg:18}).torus(.55,.08,`#ffd45a`,{at:[0,.85,0],rot:[90,0,0],seg:18}).ball(.2,`#ffd45a`,{at:[0,-1.65,0],detail:1}).geometry();i.rotateZ(t*Math.PI/2);let a=new Z(`metal`).box(2.6,.7,.24,`#8a5a30`,{at:[0,-.65,.68]}).box(2.6,.7,.24,`#8a5a30`,{at:[0,-.65,-.68]}).box(1.6,.5,.24,`#8a5a30`,{at:[t*.2,-.15,.68]}).box(1.6,.5,.24,`#8a5a30`,{at:[t*.2,-.15,-.68]}).box(2.2,.2,1.4,`#6d4526`,{at:[0,-.9,0]});for(let e of[-.85,.85])for(let t of[-.95,.95])a.cyl(.42,.42,.2,`#6d4526`,{at:[e,-1,t],rot:[90,0,0],seg:14}).cyl(.14,.14,.26,`#ffd45a`,{at:[e,-1,t],rot:[90,0,0],seg:8});a.box(4.2,.25,4.2,`#a9793f`,{at:[0,-1.55,0]}).box(4.4,.2,.3,`#6d4526`,{at:[0,-1.4,2]}).box(4.4,.2,.3,`#6d4526`,{at:[0,-1.4,-2]});for(let e=0;e<3;e++)a.ball(.4,`#23273a`,{at:[t*(1.4-e*.05),-1.05+(e===2?.65:0),e===2?1.35:1+e*.75],detail:2});let o=a.geometry(),s=r.map((n,r)=>{let a=e.at(n),s=new R;s.position.set(t*6.4,1.35,0),a.add(s);let c=$(i,dy);c.castShadow=!0,s.add(c);let l=$(o,dy);l.castShadow=l.receiveShadow=!0,s.add(l);let u=e.at(n,`up`),d=new Z;r%2==0?e.floating||e.ground(n,t*6.4)<-10?t3(e,d,n,t*6.4,0,-.35,2.6):(e3(e,d,n,t*5.1000000000000005,-.3,{z:1,r:.2,color:`#8a5a30`}),e3(e,d,n,t*7.7,-.3,{z:-1,r:.2,color:`#8a5a30`})):e3(e,d,n,t*6.4,-.3,{r:.2,color:`#8a5a30`}),u.add(d.done());let f=$(new Z().ball(.46,`#ff7a2a`,{detail:2,glow:1.6}).ball(.42,`#2a2024`,{detail:2,at:[-t*.1,0,0],glow:1}).geometry(),gp.glow);a.add(f),f.visible=!1;let p=$(new A(.42,5,10,1,!0).rotateZ(-t*Math.PI/2).translate(t*2.5,0,0),Y({add:!0,occ:.4,side:2,frag:`float v=1.-vUv.y; col=vec3(1.,.5,.14)*pow(v,1.6)*1.1*(.6+.6*vn(vec2(vUv.x*8.,vUv.y*7.-uTime*22.)));`}),7);f.add(p);let m=new X({n:e.by(9,26),shape:`smoke`,loop:!1,drag:2.6,alpha:.75,init:(r,i)=>{e.pt(n,t*3.9000000000000004,1.35,0,i.p),e.dir(n,-t*e.r(1,13),e.r(-1.2,2.2),e.r(-1.8,1.8),i.v),i.c.set(`#eceef2`),i.life=e.r(.5,1.4),i.size=.4,i.grow=3.6,i.spin=e.r(-2,2)}});e.add(m.mesh);let h=$(new ne(2,20),Y({add:!0,occ:.3,side:2,u:{uK:{value:0}},frag:`vec2 q=vUv*2.-1.; float r=length(q), an=atan(q.y,q.x); col=vec3(1.,.62,.2)*pow(max(0.,1.-r*(1.+.35*sin(an*7.))),1.5)*2.4*uK;`}),9);return h.position.set(-t*2.5,0,.1),s.add(h),{c:s,b:c,ball:f,pf:m,fl:h,age:9,P:e.pt(n,t*4,1.35)}});e.on(n=>{s.forEach((i,a)=>{(e.cue(n,`f`+a,r[a],.62)||pb(n,3.4,a*.6))&&(i.age=0,i.pf.fire(),n.fx.sound(`cannon`,{at:i.P}),n.riding&&n.fx.shake(.5,.3)),i.age=n.riding&&i.age<5?Math.max(i.age+n.dt,.62-e.tta(n,r[a])):i.age+n.dt;let o=i.age,s=3.8000000000000003-o*34;i.ball.visible=o<1.5,i.ball.position.set(t*s,1.35-2.2*o*o,0),i.b.position.x=t*.9*Math.exp(-o*5)*Math.min(1,o*40),i.fl.material.uniforms.uK.value=Math.max(0,1-o*8),i.fl.visible=o<.13,e.cue(n,`w`+a,r[a],.4)&&n.fx.sound(`whoosh`,{rate:1.5,gain:.6})})}),e.onReset(()=>s.forEach(e=>{e.age=9,e.pf.clear()}))},nearmiss:e=>{let t=e.side,n=Math.max(0,e.s0-42),r=Math.min(e.track.length,e.s0+72),i=n=>{let r=n-e.s0,i=de(r>0?(r-34)/34:(-r-14)/28);return{x:t*(2.75+i*13),y:-i*1.5+.12}},a=t>0?`#ffb020`:`#25d7ea`,o=new Z(`metal`),s=(t,a,s,c)=>o.raw(s2(e.track,n,r,e=>{let n=i(e);return c2(s,7,n.x+t,n.y+a)},{step:1.2,color:c}),`metal`);s(-.55,0,.08,a),s(.55,0,.08,a),s(0,-.6,.17,a),e.add(o.done());let c=new R,l=o6(n+.5,r-.5,1.5);m4(e,new Z(`metal`).box(1.1,.08,.13,`#eef1f7`,{at:[0,-.1,0]}).rod([-.5,-.1,0],[0,-.55,0],.045,`#eef1f7`).rod([.5,-.1,0],[0,-.55,0],.045,`#eef1f7`).geometry(),dy,l.length,(t,n)=>{e.move(c,l[t]);let r=i(l[t]);return n.position.set(r.x,r.y,0),c.matrix});for(let t of o6(n+6,r-4,18)){let n=e.at(t,`up`),r=new Z,a=i(t);e3(e,r,t,a.x,a.y-.75,{r:.18,color:`#eef1f7`}),n.add(r.done())}let u=e=>{let t=new Z(`metal`).box(1.7,.5,2.5,`#6a3fe0`,{at:[0,.5,0]}).box(1.76,.12,2.56,`#ffd21f`,{at:[0,.78,0]}).box(1.5,.75,.16,`#2a2140`,{at:[0,1.05,-1.1]}).box(1.5,.75,.16,`#2a2140`,{at:[0,1.05,.05]});e&&t.extrude([[-.85,.25],[.85,.25],[.85,.85],[-.85,.85]],.4,`#6a3fe0`,{at:[0,0,1.35]}).box(1.4,.45,.5,`#6a3fe0`,{at:[0,.5,1.65]}).cone(.5,.9,`#ffd21f`,{at:[0,.52,2.1],rot:[90,0,0],seg:4}).sphere(.2,`#fff6d8`,{at:[.55,.62,1.9],glow:4,seg:10}).sphere(.2,`#fff6d8`,{at:[-.55,.62,1.9],glow:4,seg:10});let n=[`#ff4f6a`,`#37c871`,`#2f8fe8`,`#ff9a2e`];return[[-.4,-.6],[.4,-.6],[-.4,.55],[.4,.55]].forEach(([r,i],a)=>{t.cyl(.18,.22,.6,n[(a+ +!!e)%4],{at:[r,1.05,i],seg:8}).ball(.2,`#ffd9b8`,{at:[r,1.55,i],detail:2}).dome(.22,[`#2a1c18`,`#6b4226`,`#caa04a`,`#3a2a50`][a],{at:[r,1.58,i-.02],seg:10}).box(.05,.07,.03,`#1b1420`,{at:[r+.07,1.57,i+.18]}).box(.05,.07,.03,`#1b1420`,{at:[r-.07,1.57,i+.18]}).ball(.075,`#8a1c26`,{at:[r,1.45,i+.17],detail:1,s:[.9,1.2,.4]});for(let o of[-1,1])t.rod([r+o*.18,1.3,i],[r+o*.3,1.95,i-.1],.055,n[(a+ +!!e)%4]).ball(.075,`#ffd9b8`,{at:[r+o*.3,2,i-.1],detail:1})}),t.geometry()},d=$(u(!0),dy),f=new gr(u(!1),dy,3);for(let t of[d,f])t.castShadow=!0,t.frustumCulled=!1,e.add(t);d.matrixAutoUpdate=!1;let p=$(new g(6,3),Y({add:!0,occ:.15,side:2,u:{uK:{value:1}},frag:`vec2 q=(vUv*2.-1.)*vec2(2.,1.); float g=0.; for(int i=0;i<2;i++){ vec2 d=q-vec2(i==0?.37:-.37,0.); g+=pow(max(0.,1.-length(d)*1.1),5.)*1.6+max(0.,1.-abs(d.y)*22.)*max(0.,1.-abs(d.x)*1.1)*.5; } col=vec3(1.,.95,.8)*g*uK;`}),9);p.position.set(0,.62,2.15),d.add(p);let m=new L,h=new L,_=new L,v=new L,y=new L,b=new ni,x=t=>{let a=sn(t,n+.6,r-.6),o=i(a-.5),s=i(a+.5);return e.pt(a-.5,o.x,o.y,0,m),e.pt(a+.5,s.x,s.y,0,h),y.copy(m).sub(h).normalize(),e.dir(a,0,1,0,v),_.crossVectors(v,y).normalize(),v.crossVectors(y,_),b.makeBasis(_,v,y),b.setPosition(m.add(h).multiplyScalar(.5)),b};e.on(i=>{let a=Math.max(16,i.v*.95),o=i.riding?e.tta(i):2.4-i.time%4.6,s=e.s0+(i.riding?a:22)*o,c=s<r&&s+12.4>n;if(d.visible=f.visible=c,c){d.matrix.copy(x(s)),d.matrixWorldNeedsUpdate=!0;for(let e=0;e<3;e++)f.setMatrixAt(e,x(s+(e+1)*3.1));f.instanceMatrix.needsUpdate=!0}p.material.uniforms.uK.value=r3(s,n,e.s0+8),e.cue(i,`h`,e.s0,1.1)&&i.fx.sound(`horn`,{at:e.pt(Math.min(r,e.s0+20),t*2.7,1)}),e.cue(i,`s`,e.s0,.35)&&i.fx.sound(`scream`,{at:e.pt(e.s0,t*2.7,1.5)}),e.cue(i,`p`,e.s0,.02)&&(i.fx.sound(`whoosh`,{gain:1.2,rate:.9}),i.fx.shake(.7,.45))})}},m8=Math.PI/180;function h8(e,t,n,r,i={}){t.forEach(([t,a,o],s)=>{let c=n*(s%2?.72:1);e.cone(i.r??n*.3,c,i.c??`#fff6dc`,{at:[t,a+r*c/2,o],rot:[r<0?180:0,s*40,(i.lean??0)*Math.sign(t)],seg:5})})}function g8(e,t=`#0b4f86`,n=`#5fd0f2`){let r=[],i=[],a=[],s=[];for(let t=0;t<=6;t++)for(let n=0;n<=40;n++){let o=n/40*I,c=t/6*e;if(r.push(Math.cos(o)*c,0,Math.sin(o)*c),i.push(n/40,t/6),a.push(0,1,0),t&&n<40){let e=(t-1)*41+n,r=e+40+1;s.push(e,e+1,r,e+1,r+1,r)}}let c=new o;c.setAttribute(`position`,new st(r,3)),c.setAttribute(`normal`,new st(a,3)),c.setAttribute(`uv`,new st(i,2)),c.setIndex(s);let l={uD:{value:new O(t)},uL:{value:new O(n)},uK:{value:.3},uR:{value:e}},u=Y({side:2,u:l,frag:`float q=vUv.y, an=vUv.x*6.283+q*3.-uTime*.5; vec2 s=vec2(cos(an),sin(an))*q*uR; float n=fbm(s*.9+uTime*.25); float w=.5+.5*sin(q*uR*3.2-uTime*6.); float f=smoothstep(.55,.78,n+uK*.32*w)+smoothstep(.9,.99,q)*.7+smoothstep(.25+uK*.4,.0,q)*uK; col=mix(uD,uL,n*.7+.15); col=mix(col,vec3(.95,.99,1.),clamp(f,0.,1.)*.85);`});return Object.assign($(c,u),{u:l})}var _8={trex:e=>{let t=e.side,n=e.size,r=f4(e),i=r.o,a=1.62,o=58*m8,s=t*(a+5.4*n),c=-1-(3.2+2.45*Math.cos(o))*n,l=Math.max(-3.5*n,r.low(s,c)),u=`#c4662f`,d=`#5b2a1c`,f=`#f0dfae`;r.stand(s,c-.3*n,l,2.9*n);let p=(e,t=.32)=>(n,r,i)=>{let a=n*e%1,o=Math.sin(r);o>-.15&&a<t*de((o+.15)*1.3)&&i.set(d)},m=new R;m.position.set(s,l,c),m.rotation.y=-t*.5,m.scale.setScalar(n),i.add(m);let h=new Z;h.raw(Q([{at:[0,3.55,-1.7],w:.6,h:.7},{at:[0,3.6,-.7],w:1,h:1.15},{at:[0,3.5,.5],w:1.15,h:1.3},{at:[0,3.8,1.6],w:.98,h:1.12},{at:[0,4.3,2.4],w:.68,h:.8},{at:[0,4.6,2.8],w:.5,h:.55}],{seg:14,sub:4,color:u,belly:f,paint:p(5)}),`smooth`);for(let e of[-1,1]){h.raw(Q([{at:[e*.72,3.9,-.35],w:.32,h:.6},{at:[e*.98,3.1,.05],w:.5,h:.82},{at:[e*1.05,2.1,.55],w:.38,h:.5},{at:[e*1.05,1.2,-.15],w:.25,h:.3},{at:[e*1.05,.55,-.42],w:.2,h:.23},{at:[e*1.05,.2,0],w:.3,h:.24}],{seg:9,color:u,belly:n4(u,f,.35),up:[0,0,1],paint:p(6,.25)}),`smooth`);for(let t of[-.34,0,.34])h.raw(Q([{at:[e*1.05,.2,-.1],w:.16,h:.2},{at:[e*1.05+t,.17,.55],w:.16,h:.17},{at:[e*1.05+t*1.7,.1,.95],w:.08,h:.09}],{seg:7,sub:2,color:u}),`smooth`).cone(.08,.34,`#2a2024`,{at:[e*1.05+t*1.85,.1,1.08],rot:[90,0,0],seg:5});h.raw(Q([{at:[e*.72,3.65,1.9],w:.2,h:.22},{at:[e*.95,3.2,2.25],w:.14,h:.15},{at:[e*.75,3.1,2.75],w:.09,h:.1}],{seg:7,color:u}),`smooth`);for(let t of[-.08,.08])h.cone(.05,.24,`#2a2024`,{at:[e*.75+t,3,2.88],rot:[120,0,0],seg:4})}for(let e=0;e<7;e++){let t=-1.5+e*.62;h.cone(.16,.42,d,{at:[0,4.35+Math.max(0,e-3)*.24+(e<2?-.1:.32),t],rot:[-16,0,0],s:[.45,1,1.4],seg:5})}m.add(h.done());let g=new a4(6.4,7,[{w:.62,h:.72},{w:.5,h:.58},{w:.34,h:.4},{w:.2,h:.24},{w:.05,h:.06}],{seg:10,sub:5,color:u,belly:f,paint:p(8),level:.3});m.add(g.mesh),m.updateMatrix();let _=new L(0,4.45,2.55).applyMatrix4(m.matrix),v=new L(0,.35,1).transformDirection(m.matrix),y=new a4(2.6*n,6,[{w:.62*n,h:.7*n},{w:.55*n,h:.66*n},{w:.55*n,h:.64*n}],{seg:12,sub:5,color:u,belly:f,paint:p(4),level:.3});i.add(y.mesh);let b=new R;b.scale.setScalar(n),i.add(b);let x=new Z;x.raw(Q([{at:[0,.1,-.45],w:.42,h:.42},{at:[0,.2,.1],w:.66,h:.55,hb:.42},{at:[0,.24,.75],w:.64,h:.5,hb:.3},{at:[0,.16,1.45],w:.46,h:.38,hb:.24},{at:[0,.12,2.1],w:.38,h:.32,hb:.22},{at:[0,.06,2.45],w:.2,h:.16,hb:.14}],{seg:14,sub:4,pow:.78,color:u,belly:`#8a2a2c`,paint:p(4.4,.22)}),`smooth`);let S=(e,t,n,r,i,a)=>{let o=[];for(let s=0;s<e;s++){let c=s/(e-1),l=ui(t,n,c**1.6);for(let e of[-1,1])o.push([e*l,r,ui(i,a,c)])}return o};h8(x,S(8,.54,.16,-.06,.55,2.36),.32,-1,{r:.085});for(let e of[-1,1]){x.ball(.22,d,{at:[e*.42,.68,.78],s:[.8,.6,1.9],rot:[12,e*-10,0],detail:2}).sphere(.06,`#1b0d0c`,{at:[e*.17,.33,2.3],seg:6});let t=o3(.17,{iris:`#ffd21f`,white:`#ffef9a`,slit:!0,glow:1.5});t.position.set(e*.52,.5,.86),t.rotation.y=e*.85,b.add(t)}b.add(x.done());let C=new R;C.position.set(0,-.1,.15),b.add(C);let w=new Z;w.raw(Q([{at:[0,-.12,-.2],w:.5,h:.2,hb:.3},{at:[0,-.16,.5],w:.52,h:.08,hb:.34},{at:[0,-.14,1.3],w:.38,h:.07,hb:.24},{at:[0,-.1,2],w:.26,h:.07,hb:.17},{at:[0,-.08,2.2],w:.1,h:.05,hb:.08}],{seg:14,sub:3,pow:.8,color:`#8a2a2c`,belly:f}),`smooth`).raw(Q([{at:[0,-.04,.1],w:.26,h:.08},{at:[0,.02,1],w:.24,h:.09},{at:[0,.06,1.7],w:.1,h:.05}],{seg:8,color:`#e8697a`}),`smooth`),h8(w,S(7,.44,.12,-.12,.45,2),.27,1,{r:.075}),C.add(w.done());let T=new L,E=new L(t*(a+3.5*n),l+5.7*n,c+3.9*n),D=new L(t*(a+4*n),l+6.9*n,c+2.6*n),O=new L(t*(a+(2.45*Math.sin(o)+.75*Math.cos(o))*n),1.35+.3*n,c+3.2*n),k=new L,A=new L,j=new L,M=0;e.on(r=>{let i=r.riding?e.tta(r):9,a=l8(r,i),s=r.riding?n3(i,1.7,1.05,.5):n3((r.time+2.6)%6,3,3.7,5.2),c=r.riding?u8(a,[[.72,0],[.3,1],[-.2,1],[-1.1,0]]):0,u=r.riding?u8(a,[[.06,0],[-.01,1],[-.25,1],[-.6,0]]):0,d=Math.sin(r.time*1.7);T.copy(E).lerp(D,s).lerp(O,c),T.y+=d*.06*n,T.x+=Math.sin(r.time*.9)*.12*n*(1-c),b.position.copy(T),p3(b,r.head,1.15);let f=-t*ui(.35,o,c),p=b.quaternion.clone();b.rotation.set((6+6*d*.3-30*s*(1-c))*m8,f,Math.sin(r.time*31)*.05*s),!c&&!s?b.quaternion.slerp(p,.8):c<1&&b.quaternion.slerp(p,.5*(1-c)),C.rotation.x=ui(10+4*d,44,Math.max(s,c))*(1-u*.95)*m8,j.set(0,0,-1).applyQuaternion(b.quaternion),k.copy(_).addScaledVector(v,.9*n),A.copy(T).addScaledVector(j,+n),y.bezier(_,k,A,T).pose(),M+=r.dt*(1.3+s*5),g.pts.forEach((e,t)=>{let n=t/6;e.set(Math.sin(M-n*2.4)*1.5*n*n,3.6+.5*n-1.1*n*n+.25*Math.sin(M*.7-n*2),-1.4-5.6*n)}),g.pose(),m.position.y=l+(d*.03-.18*s)*n,m.rotation.x=-.1*s+.12*c;for(let[t,n]of[2.4,1.9].entries())e.cue(r,`s`+t,e.s0,n)&&(r.fx.sound(`boom`,{gain:.45,rate:.6}),r.fx.shake(.45,.3));e.cue(r,`r`,e.s0,1.25)&&(r.fx.sound(`roar`,{at:e.pt(e.s0,t*4,3)}),r.fx.shake(.5,.8)),e.cue(r,`l`,e.s0,.62)&&r.fx.sound(`whoosh`,{rate:.7}),e.cue(r,`b`,e.s0,.04)&&(r.fx.sound(`crash`,{gain:.6,rate:1.5}),r.fx.shake(1,.4),r.fx.drops(.3))})},shark:e=>{let t=e.side,n=e.size*1.35,r=f4(e),i=r.o,a=4.6+1.4*n,o=3.4+1*n,s=2+1.1*n,c=Math.min(r.low(a,0),r.low(-a,0)),l=e.floating||c<-7,u=l?-2.7:Math.max(c+.35,-7),d=2.5+1.15*n,f=[new L(t*a,u,-1.6-o),new L(-t*a,u,-1.6+o)],p=f.map(t=>{let n=g8(s);n.position.copy(t),i.add(n);let a=new Z;for(let n=0;n<16;n++){let r=n/16*I,i=e.r(.45,.8);a.ball(i,r4(`#8b93a0`,e.r(-.2,.15)),{at:[t.x+Math.cos(r)*(s+.25),u-.1,t.z+Math.sin(r)*(s+.25)],s:[1,.8,1],rot:[e.r(0,90),e.r(0,90),0],detail:1})}return l&&a.lathe([[.3,-2.6],[s*.55,-1.9],[s+.3,-.25],[s+.3,-.1]],`#6f7886`,{at:[t.x,u,t.z],seg:14}),i.add(a.done()),l&&r.stand(t.x,t.z,u-1.9,s*.5),n}),m=new R;m.scale.setScalar(n),i.add(m);let h=`#4d6a86`,g=new Z;g.raw(Q([{at:[0,.05,-2.3],w:.14,h:.2},{at:[0,0,-1.4],w:.42,h:.5},{at:[0,0,-.3],w:.74,h:.86},{at:[0,0,.7],w:.8,h:.88,hb:.72},{at:[0,.08,1.5],w:.68,h:.7,hb:.36},{at:[0,.18,2.2],w:.46,h:.42,hb:.12},{at:[0,.26,2.75],w:.16,h:.14,hb:.06}],{seg:16,sub:4,color:h,belly:`#f3f6f8`,paint:(e,t,n)=>{e>.7&&Math.sin(t)<-.55&&n.set(`#a3303a`)}}),`smooth`),g.extrude([[-.75,0],[.55,0],[-.1,.65],[-.62,1.15]],.12,r4(h,-.12),{at:[0,.72,.1],rot:[0,-90,0],bevel:.03});for(let e of[-1,1]){g.extrude([[0,.5],[0,-.45],[1.5,-1],[1.65,-.85]],.1,r4(h,-.08),{at:[e*.62,-.25,.6],rot:[90,0,0],s:[e,1,1],bevel:.03});for(let t=0;t<4;t++)g.box(.05,.5,.06,`#22313f`,{at:[e*(.795-t*.012),.02,.78+t*.17],rot:[14,0,0]});let t=o3(.12,{iris:`#15181d`,white:`#0c0e12`});t.position.set(e*.5,.36,1.78),t.rotation.y=e*1.2,m.add(t),g.box(.05,.05,.4,`#22313f`,{at:[e*.53,.53,1.8],rot:[14,0,0]})}let _=[];for(let e=0;e<9;e++){let t=-1.35+e/8*2.7;_.push([Math.sin(t)*.5,-.02,1.35+Math.cos(t)*.9])}h8(g,_,.24,-1,{r:.1,c:`#ffffff`}),m.add(g.done());let v=new R;v.position.set(0,-.28,1),m.add(v);let y=new Z().raw(Q([{at:[0,-.12,-.35],w:.6,h:.2,hb:.36},{at:[0,-.12,.35],w:.56,h:.06,hb:.3},{at:[0,-.08,.95],w:.34,h:.05,hb:.17},{at:[0,-.05,1.2],w:.1,h:.04,hb:.06}],{seg:14,color:`#a3303a`,belly:`#f3f6f8`}),`smooth`);h8(y,_.map(([e,,t])=>[e*.88,-.1,t-1.15]),.22,1,{r:.09,c:`#ffffff`}),v.add(y.done());let b=new R;b.position.set(0,.05,-2.2),m.add(b),b.add(new Z().extrude([[.25,0],[-.1,.35],[-1.15,1.45],[-.7,.2],[-1,-.85],[-.1,-.3]],.1,r4(h,-.1),{rot:[0,-90,0],bevel:.03}).done());let x=f.map(t=>{let n=new X({n:e.by(40,90,140),shape:`drop`,loop:!1,grav:-11,alpha:.9,fout:.3,init:(n,i)=>{let a=e.r(0,I),o=e.r(1.5,4.5);i.p.set(t.x+Math.cos(a)*.8,u+.2,t.z+Math.sin(a)*.8).applyMatrix4(r.W),i.v.set(Math.cos(a)*o,e.r(4,10),Math.sin(a)*o),i.c.set(e.rnd()<.5?`#ffffff`:`#bfeaff`),i.life=e.r(.9,1.7),i.size=e.r(.05,.16),i.grow=.6}});return e.add(n.mesh),n}),S=(e,t)=>t.lerpVectors(f[0],f[1],e).setY(u+(d-u)*4*e*(1-e)),C=new L,w=new L,T=new _n,E=0;e.on(n=>{let r=e.tta(n),i=n.riding?sn(.5+(.2-r)/1.5,-.4,1.4):(n.time-.1)/3.4%1*1.15-.06;m.visible=i>-.16&&i<1.16,S(i-.01,C),S(i+.01,w),m.position.copy(S(i,T.position)),T.position.copy(m.position),T.lookAt(T.position.x+w.x-C.x,T.position.y+(w.y-C.y)*.62,T.position.z+w.z-C.z),m.quaternion.copy(T.quaternion),m.rotateZ(t*.5*Math.sin((i-.2)*2));let o=Math.sin(n.time*11);b.rotation.y=o*.45,m.rotateY(o*.05),v.rotation.x=(10+32*n3(i,.02,.34,.85))*m8,p.forEach((e,t)=>{e.u.uK.value=.25+Math.max(0,1.3-Math.abs(i-t)*7)}),E<.02&&i>=.02&&i<.5&&(x[0].fire(),n.riding&&(n.fx.sound(`splash`,{at:e.pt(e.s0,t*a,0)}),n.fx.sound(`roar`,{gain:.4,rate:.7}))),E<.97&&i>=.97&&i<1.3&&(x[1].fire(),n.riding&&n.fx.sound(`splash`,{gain:1.1,at:e.pt(e.s0,-t*a,0)})),E=i,e.cue(n,`w`,e.s0,.12)&&(n.fx.sound(`whoosh`,{rate:.75}),n.fx.drops(.7),n.fx.shake(.45,.35))}),e.onReset(()=>{E=0,x.forEach(e=>e.clear())})},dragon:e=>{let t=e.side,n=e.p.color??0,r=t4(n,0),i=r4(r,-.55),a=n4(`#ffe2a0`,r,.12),s=new O,c=n===9,l=new a4(11.5,13,[{w:.3,h:.36},{w:.34,h:.42},{w:.5,h:.6},{w:.86,h:.98},{w:.9,h:1},{w:.66,h:.74},{w:.42,h:.46},{w:.28,h:.31},{w:.17,h:.19},{w:.06,h:.07}],{seg:12,sub:5,color:r,belly:a,level:.35,paint:(e,t,n)=>{c&&Math.sin(t)>-.35&&n.copy(e4(9,e*1.2,s)),Math.sin(t)<-.45&&e*34%1<.2?n.multiplyScalar(.72):Math.sin(t)>.2&&n.multiplyScalar(.82+.3*(e*40%1*(.5+.5*Math.sin(t*8))))}});e.add(l.mesh);let u=new ni,d=new _n,f=m4(e,new Z().cone(.17,.62,i,{at:[0,.22,0],rot:[24,0,0],s:[.4,1,1.35],seg:5}).geometry(),dy,15,()=>void 0,{shadow:!0});f.frustumCulled=!1;let p=new R;p.matrixAutoUpdate=!1,e.add(p),p.add(new Z().extrude([[0,.05],[.55,.5],[.4,.05],[1.2,0],[.4,-.05],[.55,-.5],[0,-.05]],.07,i,{rot:[90,-90,0]}).done());let m=new R;m.matrixAutoUpdate=!1,e.add(m);let h=new Z;h.raw(Q([{at:[0,0,-.5],w:.32,h:.38},{at:[0,.1,.05],w:.52,h:.44,hb:.36},{at:[0,.12,.6],w:.46,h:.38,hb:.2},{at:[0,.08,1.15],w:.32,h:.24,hb:.15},{at:[0,.1,1.6],w:.29,h:.24,hb:.14},{at:[0,.04,1.85],w:.12,h:.1,hb:.1}],{seg:12,sub:4,pow:.82,color:r,belly:`#7a1f24`}),`smooth`);for(let e of[-1,1]){h.raw(Q([{at:[e*.26,.38,-.05],w:.13,h:.13},{at:[e*.42,.72,-.65],w:.1,h:.1},{at:[e*.5,.78,-1.3],w:.06,h:.06},{at:[e*.46,1.02,-1.75],w:.012,h:.012}],{seg:7,color:`#fff0c8`}),`smooth`).cone(.1,.6,`#fff0c8`,{at:[e*.5,.02,-.4],rot:[-100,0,e*-20],seg:5}).ball(.13,i,{at:[e*.33,.43,.55],s:[.8,.6,2],rot:[14,e*-10,0],detail:2}).sphere(.05,`#ff7a1a`,{at:[e*.15,.28,1.74],glow:1.6,seg:6}),h.tube([[e*.24,.12,1.62],[e*.7,.2,1.7],[e*.95,0,1.2],[e*1.3,.15,.7]],.026,a,{radial:4,seg:10,smooth:!0});let t=o3(.13,{iris:`#ffe11f`,white:`#fff3a0`,slit:!0,glow:2});t.position.set(e*.37,.28,.62),t.rotation.y=e*.95,m.add(t)}let g=(e,t,n,r,i,a)=>Array.from({length:e*2},(o,s)=>{let c=(s>>1)/(e-1);return[(s%2?1:-1)*ui(t,n,c),r,ui(i,a,c)]});h8(h,g(6,.36,.18,-.02,.5,1.72),.2,-1,{r:.055}),m.add(h.done());let _=new R;_.position.set(0,-.12,.1),m.add(_);let v=new Z().raw(Q([{at:[0,-.08,-.15],w:.4,h:.12,hb:.22},{at:[0,-.08,.6],w:.34,h:.05,hb:.2},{at:[0,-.04,1.3],w:.23,h:.05,hb:.13},{at:[0,0,1.6],w:.08,h:.04,hb:.06}],{seg:10,color:`#7a1f24`,belly:a}),`smooth`).cone(.09,.5,i,{at:[0,-.36,1.2],rot:[205,0,0],seg:5});h8(v,g(5,.28,.12,-.05,.4,1.42),.17,1,{r:.05}),_.add(v.done());let y=new ii({vertexColors:!0,roughness:.7,side:2,emissive:new O(c?`#9b4dff`:r),emissiveIntensity:.22}),b=(e,t,n)=>{let r=[],i=[],a=new O(t),s=new O(n),c=new O;for(let t of e)for(let e of t)r.push(...e),c.copy(a).lerp(s,sn(e[2]/3,0,1)),i.push(c.r,c.g,c.b);let l=new o;return l.setAttribute(`position`,new st(r,3)),l.setAttribute(`color`,new st(i,3)),l.computeVertexNormals(),l},S=c?`#ff5fb0`:r4(r,-.3),C=c?`#2f6bff`:n4(r,`#ffb45a`,.45),w=[-1,1].map(t=>{let n=new R,i=new R,a=new R;n.matrixAutoUpdate=!1,e.add(n),n.add(i),a.position.set(t*2.5,0,-.55),i.add(a),i.add($(b([[[t*.4,0,-.35],[t*2.5,0,-.55],[t*2.35,0,2.2]],[[t*.4,0,-.35],[t*2.35,0,2.2],[t*1.4,0,1.65]],[[t*.4,0,-.35],[t*1.4,0,1.65],[t*.3,0,1.9]]],S,C),y),new Z().rod([t*.35,0,-.35],[t*2.5,0,-.55],.15,r,{r2:.1,smooth:!0,seg:7}).cone(.09,.5,`#fff0c8`,{at:[t*2.55,0,-.85],rot:[-90,0,0],seg:5}).done());let o=[[t*2.9,0,.9],[t*2.5,0,1.75],[t*1.35,0,2.7],[t*-.15,0,2.75]],s=[[t*2.25,0,1.15],[t*1.6,0,1.95],[t*.6,0,2.3]];a.add($(b([0,1,2].flatMap(e=>[[[0,0,0],o[e],s[e]],[[0,0,0],s[e],o[e+1]]]),S,C),y));let c=new Z;return o.forEach(e=>c.rod([0,0,0],e,.075,r,{r2:.025,smooth:!0,seg:5})),a.add(c.done()),{r:n,i,oq:a,s:t}}),T=_y({rep:5,speed:2.6,gain:2}),E=(e,t)=>new x(e,.16,t,14,8,!0).translate(0,t/2,0).rotateX(Math.PI/2),D=new R;for(let[e,t]of[[2.3,12],[1.3,9.5],[.6,6]]){let n=$(E(e,t),T,9);n.frustumCulled=!1,D.add(n)}D.position.set(0,-.02,1.6),D.rotation.x=.1,m.add(D);let k=new X({n:e.by(20,50,80),glow:3,follow:!0,init:(t,n)=>{n.p.set(0,0,2.5),n.v.set(e.r(-2,2),e.r(-1,3),e.r(8,18)),n.c.set(e.rnd()<.5?`#ff8a2a`:`#ffd27a`),n.life=e.r(.5,1.2),n.delay=e.r(0,9),n.size=e.r(.04,.09)}});m.add(k.mesh);let A=new L,j=new L,M=new L,N=new L,ee=new L,te=e.track.length-.5,ne=(t,n,r,i,a,o,s)=>{let c=r*2.3-n*.55,l=Math.min(1,n/3);return e.pt(sn(t-n,.5,te),i+Math.sin(c*.8)*.42*l,a-o*n*.34+Math.sin(c)*.4*l,Math.min(0,te-t+n),s)};e.on(n=>{let r=(n.rider-e.s0)/Math.max(1,e.len),i=n.riding&&n.rider>e.s0-140,a,o,s,c=0,h,g;if(i){let i=e=>{for(let t=1;t<e.length;t++)if(r<e[t][0])return ui(e[t-1][1],e[t][1],de((r-e[t-1][0])/(e[t][0]-e[t-1][0])));return e[e.length-1][1]},l=r<1?Math.max(8.5,e.s0+17-n.rider):8.5+(n.rider-e.s1)*.9;a=n.rider+l,o=t*i([[-.5,9],[-.1,6.5],[.12,3.9],[.4,3.7],[.55,0],[.7,-3.9],[.9,-4],[1.1,-9]]),s=i([[-.5,9],[-.1,5],[.12,2.6],[.36,2.3],[.55,5.6],[.7,2.6],[.88,3],[1.5,26]]),c=r>.88&&r<1.5?.6:r>.36&&r<.5?.45:0,h=Math.max(n3(r,.4,.5,.62),n3(r,.7,.76,.86)),g=Math.max(n3(r,.14,.26,.4),.8*n3(r,.62,.68,.74))}else a=e.s0+e.len*.5+4.5+Math.sin(n.time*.5)*1.5,o=t*3.4,s=2.9+Math.sin(n.time*1.1)*.35,h=sn(Math.sin(n.time*1.05-.4)*2.2,0,1),g=0;let v=!n.riding||r<2.2;for(let e of[l.mesh,f,p,m,...w.map(e=>e.r)])e.visible=v;if(!v)return;e.dir(sn(a,0,te),0,1,0,l.up),l.pts.forEach((e,t)=>ne(a,t*.96,n.time,o,s,c,e)),l.pose(),A.copy(l.pts[0]).sub(l.pts[1]).normalize(),M.copy(l.up),h>.01&&i&&(e.pt(sn(a+6,0,te),o*.25,.3,0,j).sub(l.pts[0]).normalize(),A.lerp(j,h*.8).normalize()),g>.01&&(j.copy(n.head).sub(l.pts[0]).normalize(),e.dir(sn(a,0,te),+-Math.sign(o||t),-.1,.35,N).normalize(),A.lerp(j.lerp(N,.35),g).normalize()),N.crossVectors(M,A).normalize(),ee.crossVectors(A,N),m.matrix.makeBasis(N,ee,A).setPosition(j.copy(l.pts[0]).addScaledVector(A,.15)),m.matrixWorldNeedsUpdate=!0,_.rotation.x=(6+32*Math.max(h,g*(.6+.4*Math.sin(n.time*13))))*m8,T.u.uK.value=h*1.35,D.visible=h>.04,k.u.uAmt.value=h,D.scale.setScalar(.4+.6*h);for(let e=0;e<15;e++){let t=.03+e/15*.86;l.frame(t,u),d.position.set(0,ui(.36,.9,n3(t,0,.38,.95))*(t>.75?.55:1),0);let n=.5+.8*n3(t,0,.38,1);d.scale.setScalar(n),d.updateMatrix(),f.setMatrixAt(e,u.multiply(d.matrix))}f.instanceMatrix.needsUpdate=!0,l.frame(1,p.matrix),p.matrixWorldNeedsUpdate=!0;let y=n.time*(5.2+c*6)+2.7,b=Math.sin(y);l.frame(.33,u),d.position.set(0,.62,0),d.scale.setScalar(1.12),d.updateMatrix(),u.multiply(d.matrix);for(let e of w)e.r.matrix.copy(u),e.r.matrixWorldNeedsUpdate=!0,e.i.rotation.z=e.s*-1*(-.32+b*.52),e.oq.rotation.z=e.s*-1*(-.1+Math.sin(y-.9)*.5)*-1;e.cue(n,`r`,e.s0+e.len*.16)&&(n.fx.sound(`roar`,{at:l.pts[0]}),n.fx.shake(.4,.6));for(let[t,r]of[.42,.71].entries())e.cue(n,`f`+t,e.s0+e.len*r)&&n.fx.sound(`fire`,{at:l.pts[0]});i&&h>.4&&(n.fx.shake(.22,.1),n.fx.tint(`#ff7a1a`,.14,.25)),e.cue(n,`w`,e.s0-6)&&n.fx.sound(`whoosh`,{rate:.6}),e.cue(n,`x`,e.s0+e.len*.92)&&n.fx.sound(`whoosh`,{rate:.5})})},kraken:e=>{let t=e.size,n=e.p.color??6,r=n===9?`#ff5fb0`:t4(n),i=r4(r,-.45),a=n4(`#ffd9c8`,r,.25),o=e.r(0,1)<.5?-1:1,s=f4(e),c=s.o,l=s.low(6,-3),u=e.floating||l<-8,d=u?-3.4:Math.max(l+.2,-8),f=new O,p=o*(4.4+3.1*t),m=-4.5-3.4*t,h=g8(3.9*t+1.4,`#0a2c5c`,`#3fa3d6`);h.position.set(p,d,m),c.add(h);let g=new R;g.position.set(p,d,m),g.scale.setScalar(t),c.add(g);let _=new Z;_.raw(Q([{at:[0,-1.5,.3],w:2.2,h:1.9},{at:[0,.4,.3],w:2.05,h:1.85},{at:[0,1.8,.2],w:1.75,h:1.6},{at:[0,3.2,-.3],w:2.25,h:2.1},{at:[0,5,-1.2],w:2.35,h:2.2},{at:[0,6.8,-2.2],w:1.55,h:1.45},{at:[0,7.9,-2.9],w:.45,h:.45}],{seg:18,sub:5,color:r,up:[0,0,1],paint:(e,t,n)=>{Math.sin(e*31+Math.sin(t*3)*2)*Math.sin(t*5+e*9)>.55&&e>.35&&n.lerp(f.set(i),.55),Math.sin(t)>.3&&e<.35&&n.lerp(f.set(a),.45*(1-e/.35))}}),`smooth`);for(let e of[-1,1])_.ball(1,i,{at:[e*1.12,3,1.2],s:[1.1,.5,.95],rot:[16,0,e*-20],detail:3,smooth:!0}).ball(.95,r,{at:[e*1.12,1.75,1.15],s:[1.05,.45,.85],detail:3,smooth:!0});g.add(_.done());let v=[-1,1].map(e=>{let t=o3(.82,{iris:`#ffc21a`,white:`#fff6d0`,slit:!0,glow:1.15});return t.position.set(e*1.12,2.3,1.25),g.add(t),t}),y=[],b=(n,o,s,l,u=0,h=.2,g=2.4)=>{let _=e.by(6,12),v=new a4(s,12,Array.from({length:8},(e,t)=>{let n=1-t/7;return{w:l*(.1+.9*n**.85),h:l*(.1+.9*n**.85)}}),{seg:12,sub:_,color:r,belly:a,paint:(e,t,n)=>{let r=Math.sin(t),a=e*s*1.25,o=Math.abs((a+(Math.cos(t)>0?0:.5))%1-.5);r<-.35&&Math.abs(Math.cos(t))>.12&&o<.27?n.set(`#fff2e6`):r<-.35?n.lerp(f.set(`#e08a8a`),.35):r>.2&&Math.sin(e*40+t*4)>.6&&n.lerp(f.set(i),.5)}});c.add(v.mesh);let b=new L(n,d-.6,o);if(y.push({l:v,b,az:Math.sign(n)>0?Math.PI:0,ph:e.r(0,9),slam:u,L:s,lean:h,curl:g}),Math.abs(n-p)>3*t||Math.abs(o-m)>3.5*t){let e=g8(l*2.4+.5,`#0a2c5c`,`#3fa3d6`);e.position.set(n,d+.02,o),c.add(e)}},x=-d;if(b(-o*4.6,-.5,x+7.5+t,.55+.25*t,1),b(o*4.4,4.5,x+5+2*t,.4+.25*t),b(-o*5.4,7,x+5+2.4*t,.42+.26*t,0,.1,2.9),b(o*(3.4+t),-4,x+6+2*t,.42+.3*t,0,.12,2.7),e.q>0&&(b(-o*5.2,-7,x+6+3*t,.45+.3*t,0,.05,2.6),b(-o*(4.6+t),-13,x+5+3*t,.4+.3*t,0,.15,2.2)),u)for(let e of[...y.map(e=>e.b),h.position])s.stand(e.x,e.z,d-.25,e===h.position?3*t+1:1.4);let S=new X({n:e.by(40,90,140),shape:`drop`,loop:!1,grav:-11,init:(n,r)=>{let i=n%3?h.position:y[0].b;r.p.set(i.x+e.r(-2,2)*(n%3?t:.4),d+.2,i.z+e.r(-2,2)*(n%3?t:.4)).applyMatrix4(s.W),r.v.set(e.r(-4,4),e.r(4,11),e.r(-4,4)),r.c.set(e.rnd()<.5?`#ffffff`:`#bfeaff`),r.life=e.r(.9,1.8),r.size=e.r(.06,.2),r.grow=.6}});e.add(S.mesh),e.on(n=>{let r=l8(n,n.riding?e.tta(n):.8),i=n.riding?Math.max(.12,u8(r,[[2.6,.12],[1.5,1.06],[1.2,1],[-1.6,1],[-3,.12]])):1,a=n.riding?u8(r,[[1.7,0],[1.15,1],[.52,1],[.16,0],[-.6,0],[-1.1,.8]]):.25+.25*Math.sin(n.time*.9);g.position.y=d-8.2*t*(1-i)+Math.sin(n.time*1.4)*.15*t,g.rotation.y=Math.atan2(-p*.8,-m+4),g.rotation.z=Math.sin(n.time*.8)*.05;let o=Math.max(.08,Math.min(1,Math.abs(Math.sin(n.time*.55))*14));for(let e of v)p3(e,n.head,.7),e.scale.y=o;h.u.uK.value=.35+.6*n3(i,.12,.6,1.05);for(let e of y){let t=e.l.pts.length,r=e.L*i/(t-1),o=e.slam*a,s=Math.cos(e.az),c=e.b.x,l=e.b.y,u=e.b.z;for(let i=0;i<t;i++){e.l.pts[i].set(c,l,u);let a=i/(t-1),f=Math.sin(n.time*1.7+e.ph-a*4.2)*.38*a,p=e.slam?-.12+.5*a:-.1+e.lean*a+e.curl*a*a*a*(.75+.25*Math.sin(n.time*1.1+e.ph)),m=de((l-d+r-x+1.9)/3.8)*1.75,h=ui(p+f,m+Math.max(0,a-.85)*-2,o),g=Math.sin(n.time*.9+e.ph*2-a*2.5)*.7*a*(1-o);c+=s*Math.sin(h)*r,l+=Math.cos(h)*r,u+=g*r}e.l.up.set(-s,.05,0),e.l.pose()}e.cue(n,`r`,e.s0,2.4)&&(n.fx.sound(`rumble`),n.fx.sound(`gulp`,{rate:.5,delay:.4}),S.fire(),n.fx.shake(.4,.9)),e.cue(n,`s`,e.s0,1.2)&&(n.fx.sound(`hammer`,{rate:.6}),n.fx.sound(`splash`),n.fx.shake(.9,.5)),e.cue(n,`l`,e.s0,.42)&&n.fx.sound(`whoosh`,{rate:.6}),e.cue(n,`d`,e.s0,.03)&&(n.fx.drops(.8),n.fx.shake(.5,.3),n.fx.sound(`splash`,{gain:.6})),pb(n,5)&&S.fire()}),e.onReset(()=>S.clear())}},ex=Math.PI/180,tx=e=>{let t=Math.max(.85,e.size),n=e.p.color??6,r=n===9?`#ff5fb0`:t4(n),i=r4(r,-.42),a=n4(`#ffe6b8`,r,.18),o=e.at(e.s0),s=8+2*t,c=Math.min(e.track.length-.5,e.s0+s),u=new O,d=(e,t,n)=>{Math.sin(t)>.1&&Math.sin(e*17+t*2)*Math.sin(t*6-e*5)>.5&&n.lerp(u.set(i),.6)},f=3.3*t,p=n=>{let r=sn((n-e.s0)/s,0,1),i=ui(f,2.75+.25*t,r**1.6)*(1+.05*Math.sin(r*19));return c2(1,28).map(([e,t])=>[e*i*1.02,.75+t*i*(t>0?1:.86)])},m=new Z,h=new O(r),g=new O(a),_=new O(i),v=new O;m.raw(s2(e.track,e.s0+.2,c,p,{step:.7,color:(e,t)=>{let n=Math.sin(t/28*I);return v.copy(g).lerp(h,de((n+.85)/1.05)),n>0&&Math.sin(e*1.9+t)*Math.sin(t*1.7-e)>.35&&v.lerp(_,.5),v}}),`smooth`),e.add(m.done());let y=new R,x=o6(e.s0+1,c-1,1.5);m4(e,new Z().cone(.42,1.5,a,{at:[0,.5,0],rot:[28,0,0],s:[.55,1,1.2],seg:6}).geometry(),gp.solid,x.length,(n,r)=>(e.move(y,x[n]),r.position.y=p(x[n])[7][1]-.05,r.scale.setScalar(.7+.35*t*(1-n/x.length)),y.matrix),{shadow:!0});let S=t=>{let n=(t-e.s0)*1.9;return c2(2.42+.14*Math.sin(+n),18,0,.62)},C=new O;e.add($(s2(e.track,e.s0-.3,c+.05,S,{step:.4,inward:!0,color:(t,n)=>C.set(Math.sin((t-e.s0)*1.9)>.2?`#e0435a`:`#8f1530`).multiplyScalar((.35+.65*Math.exp(-(t-e.s0)*.32)+.4*r3(t,c-2.5,c))*(n%3?1:.86))}),uy));let w=new Z;w.raw(s2(e.track,c-.25,c+.12,e=>c2(e<c?3+.25*t:2.5,20,0,.68),{step:.1,color:i}),`smooth`).raw(s2(e.track,c-.1,c+.12,e=>c2(e<c?2.42:2.5,20,0,.68),{step:.1,inward:!0,color:i}),`smooth`),e.add(w.done());let T=3.3*t,E=1.2+2.5*t,D=new R,k=new R;D.position.set(0,2.2,-.4),k.position.set(0,-.2,-.4),o.add(D,k);let A=(e,t,n,r,i=0)=>Array.from({length:r},(a,o)=>{let s=o/(r-1)*Math.PI;return[Math.cos(s)*t,e+i*Math.abs(Math.cos(s)),Math.sin(s)**.8*n]}),j=new Z;j.raw(Q([{at:[0,.95,-1.2],w:T*.98,h:f-1.65,hb:.05},{at:[0,1.15,.2],w:T*1.04,h:f-1.55,hb:.05},{at:[0,1.25,E*.5],w:T*.95,h:f*.62,hb:.05},{at:[0,1.25,E*.85],w:T*.66,h:f*.38,hb:.05},{at:[0,1.25,E],w:T*.4,h:.12,hb:.03}],{seg:20,sub:4,pow:.86,color:r,belly:`#a3203f`,paint:d}),`smooth`);let M=e=>{let t=e.attributes.position.count,n=new Float32Array(t*3);for(let e=0;e<t;e++)new O(i).toArray(n,e*3);return e.setAttribute(`color`,new ue(n,3)),e},N=(e,t,n)=>M(new b(new l(A(e,t,n,13).map(e=>new L(...e))),36,.22,8));j.raw(N(1.18,T*.97,E),`smooth`);let ee=(e,t,n,r,i)=>e.forEach(([e,a,o],s)=>{let c=Math.abs(e)>1.75,l=c?t:t*.42;r.cone(c?.3:.22,l,`#fffbe6`,{at:[e*i,a+n*l/2,o-.05],rot:[n<0?180:0,s*50,0],seg:7})});ee(A(1.1,T*.9,E*.96,15),2.2,-1,j,1);for(let e of[-1,1])j.ball(.26,`#2a1020`,{at:[e*.55,1.35+f*.3,E*.86],s:[1,.7,.8],detail:1});j.ball(.3,`#d9486a`,{at:[0,1,-.4],s:[.8,1.4,.8],detail:2,smooth:!0}),D.add(j.done());let te=[-1,1].map(e=>{let n=o3(.85*t,{iris:`#ffe11f`,slit:!0,glow:1.15});n.position.set(e*1.45*t,.6+f*.76,E*.28),D.add(n);let i=new Z().dome(.93*t,r,{rot:[-24,0,e*-16],smooth:!0,seg:18}).cone(.2*t,.7*t,a,{at:[e*.35*t,1.05*t,-.25*t],rot:[-20,0,e*-18],seg:6}).done();return i.position.copy(n.position),D.add(i),n}),ne=new Z;ne.raw(Q([{at:[0,-1.35,-1.2],w:T*.95,h:.1,hb:f*.62},{at:[0,-1.35,.3],w:T*.98,h:.1,hb:f*.6},{at:[0,-1.35,E*.55],w:T*.9,h:.1,hb:f*.42},{at:[0,-1.3,E*.95],w:T*.52,h:.1,hb:.3},{at:[0,-1.28,E*1.06],w:T*.3,h:.06,hb:.1}],{seg:20,sub:3,pow:.86,color:`#a3203f`,belly:a}),`smooth`).raw(N(-1.22,T*.95,E*1.05),`smooth`).raw(Q([{at:[0,-1.1,-1.4],w:1.4,h:.3},{at:[0,-1.05,E*.4],w:1.45,h:.32},{at:[0,-1.15,E*1.1],w:1.15,h:.24},{at:[0,-1.55,E*1.1+.9],w:.6,h:.14}],{seg:12,sub:4,color:`#f2688a`}),`smooth`),ee(A(-1.15,T*.86,E*.98,13).filter(([e])=>Math.abs(e)>1.72),1.5,1,ne,1),k.add(ne.done());let re=new X({n:e.by(16,40),shape:`drop`,loop:!1,grav:-9,init:(t,n)=>{e.pt(e.s0,e.r(-2,2),2.6,-e.r(-1,E),n.p),e.dir(e.s0,e.r(-1,1),e.r(-2,1),e.r(-1,3),n.v),n.c.set(`#e9fbd8`),n.life=e.r(.6,1.2),n.size=e.r(.04,.12)}});e.add(re.mesh),e.on(t=>{let n=t.riding?e.tta(t):9,r=l8(t,e.tta(t,e.s0+1)),i=t.riding?u8(r,[[2.2,.25],[1.5,1],[1.2,.9],[.95,1],[.34,1],[.03,0],[-.15,0],[-.9,.5]]):.62+.3*Math.sin(t.time*1.3-.6);D.rotation.x=-(i*34+(t.riding&&n>.4&&n<1.5?Math.sin(t.time*34)*1.2:0))*ex,k.rotation.x=i*9*ex,D.position.y=2.2+i*.1;for(let e of te)p3(e,t.head,.75);e.cue(t,`r`,e.s0,1.5)&&(t.fx.sound(`roar`,{rate:.75,at:e.pt(e.s0,0,3)}),t.fx.shake(.6,.9)),e.cue(t,`c`,e.s0,.06)&&(re.fire(),t.fx.sound(`crash`,{gain:.5,rate:1.4}),t.fx.sound(`gulp`),t.fx.shake(1.1,.45),t.fx.drops(.6)),t.riding&&t.rider>e.s0-1&&t.rider<c&&(t.fx.darkness(.85),t.fx.reverb(.7),t.fx.tint(`#c0103a`,.16,.2)),e.cue(t,`hb`,e.s0+s*.4)&&t.fx.sound(`heartbeat`),e.cue(t,`o`,c)&&(t.fx.sound(`pop`,{rate:.6}),t.fx.shake(.4,.3))}),e.onReset(()=>re.clear())},nx=e=>{let t=e.side,n=e.p.skin??0,r=f4(e),i=r.o,a=t*8.6,o=r.low(a,-1),s=Math.max(o,-3.2),c=new R;i.add(c);let l=n===2,u=n===1,d=`#ffa64d`,f=`#fff3df`,p=`#efe6cf`,m=`#cbbd9a`,h=`#f2b01e`,g=`#3b4258`,_=`#aeb8cc`,v=new Z(l||u?`solid`:`metal`);if(l)v.raw(Q([{at:[t*2.2,.55,0],w:1.15,h:.9},{at:[t*1.1,.55,0],w:1.55,h:1.05},{at:[-t*.4,.5,0],w:1.95,h:1.05},{at:[-t*1.6,.4,0],w:1.7,h:.85}],{seg:18,sub:4,color:d,belly:f}),`smooth`).ball(1,`#ff8fa8`,{at:[t*.35,-.42,0],s:[.85,.32,1],detail:3,smooth:!0});else if(u){for(let e=0;e<4;e++){let n=-1.2+e*.8;v.raw(Q([{at:[t*1.35,.35,n*.55],w:.2,h:.2},{at:[0,.45,n*.85],w:.13,h:.13},{at:[-t*1.45,.3,n],w:.24,h:.22}],{seg:8,sub:4,color:p,belly:m}),`smooth`)}for(let n=0;n<6;n++)v.ball(.3,r4(p,e.r(-.12,0)),{at:[t*(1.5+n%2*.4),.32+e.r(-.06,.06),-.6+Math.floor(n/2)*.6],detail:2,smooth:!0})}else{v.box(3,.85,3.3,h,{at:[0,.45,0]}).box(2.6,.3,2.9,r4(h,-.18),{at:[0,.95,0]}).box(2.5,.2,2.8,g,{at:[0,0,0]}).cyl(.75,.75,.14,`#ff5a2a`,{at:[0,-.12,0],glow:2,seg:20}).cyl(.9,.9,.12,_,{at:[0,-.08,0],seg:20}).cyl(.62,.62,1.1,g,{at:[t*1.9,.45,0],rot:[0,0,90],seg:16}).raw(e6(3.2,.3),`metal`,{at:[-t*0,.62,1.66]}).raw(e6(3.2,.3),`metal`,{at:[0,.62,-1.66],rot:[0,180,0]});for(let e of[-1.1,1.1])v.cyl(.16,.16,.1,g,{at:[t*.7,1.12,e],seg:8}).cyl(.16,.16,.1,g,{at:[-t*.7,1.12,e],seg:8})}c.add(v.done());let y=(e,t,n,r)=>{let i=new Z(l||u?`solid`:`metal`);return l?(i.raw(Q([{at:[0,0,-.2],w:t,h:t*.95},{at:[0,0,e*.5],w:t*1.05,h:t},{at:[0,0,e],w:t*.8,h:t*.75}],{seg:12,color:n?f:d,belly:f}),`smooth`),n&&i.ball(t*.62,`#ff8fa8`,{at:[0,-t*.62,e*.55],s:[1,.55,1.1],detail:2,smooth:!0}).raw(Q([{at:[0,.1,e*.8],w:.12,h:.14},{at:[0,0,e+.35],w:.07,h:.09},{at:[0,-.28,e+.62],w:.01,h:.01}],{seg:6,color:`#fffdf4`}),`smooth`)):u?i.raw(Q([{at:[0,0,0],w:t*1.3,h:t*1.25},{at:[0,0,e*.22],w:t*.8,h:t*.8},{at:[0,0,e*.7],w:t*.72,h:t*.72},{at:[0,0,e],w:n?.03:t*1.15,h:n?.03:t*1.1}],{seg:9,sub:4,color:p,belly:m}),`smooth`):(i.cyl(t*1.02,t*1.02,t*2.3,g,{rot:[0,0,90],seg:12}).box(t*1.7,t*1.5,e*.82,r===1?h:_,{at:[0,0,e*.5]}).box(t*1.9,t*.4,e*.5,g,{at:[0,t*.75,e*.5]}),n&&i.cone(t*.95,e*.55,g,{at:[0,-t*.1,e*1.05],rot:[90,0,0],seg:4}).box(t*.5,.08,e*.4,`#ff5a2a`,{at:[0,t*.98,e*.5],glow:1.8})),i.done()},b=[],x=(t,n,r,i,a)=>{let o=[],s=c,u=[t,.25,n],d=new R;d.position.set(...u),d.rotation.y=r*Math.PI/2,s.add(d),s=d,u=[0,0,0];let f=l?[i*.55,i*.6]:[i,i*.78,i*.7];f.forEach((e,t)=>{let n=new R;n.position.set(...u),s.add(n),n.add(y(e,a*(1-t*(l?0:.12)),t===f.length-1,t)),o.push(n),s=n,u=[0,0,e]}),b.push({j:o,ph:e.r(0,9)})};for(let e=0;e<4;e++)x(-t*(l?1.5:1.55),-1.25+e*.83,-t,l?1.35:[1.55,1.8,1.75,1.45][e],l?.5:.32);l||x(t*1.3,1.35,t,1.45,.36);let S=(e,t,n,r)=>{let i=new Z(l||u?`solid`:`metal`);if(l)i.raw(Q([{at:[0,0,-.4],w:t,h:t},{at:[0,0,e*.5],w:(t+n)*.5,h:(t+n)*.5},{at:[0,0,e],w:n,h:n}],{seg:16,sub:9,color:d,belly:n4(d,f,.5),paint:(e,t,n)=>{e*5%1<.3&&Math.sin(t)>-.3&&n.set(`#d9731f`)}}),`smooth`);else if(u)for(let n of r?[-.24,.24]:[0])i.raw(Q([{at:[n,0,0],w:t,h:t},{at:[n*1.6,0,e*.15],w:t*.55,h:t*.55},{at:[n*1.6,0,e*.85],w:t*.5,h:t*.5},{at:[n,0,e],w:t*.9,h:t*.9}],{seg:9,sub:4,color:p,belly:m}),`smooth`);else i.box(t*1.5,t*1.5,e*.86,h,{at:[0,0,e*.5]}).box(t*1.1,t*1.7,e*.6,r4(h,-.16),{at:[0,0,e*.5]}).cyl(t*1.05,t*1.05,t*2.1,g,{rot:[0,0,90],seg:16}).cyl(.14,.14,e*.8,`#dfe5f2`,{at:[0,t*1.15,e*.45],rot:[90,0,0],seg:8}).cyl(.2,.2,e*.4,`#e8332a`,{at:[0,t*1.15,e*.25],rot:[90,0,0],seg:8});return i.done()},C=S(6,l?1.35:u?.42:.62,1.2,!1),w=S(6.4,l?1.2:u?.32:.55,1.1,!0);i.add(C,w);let T=new Z(l?`solid`:`metal`),E=new L(a,s+1.6,-1.5);if(r.stand(a,-1.5,s,3),l){for(let[e,t,n,r]of[[0,2,4.2,.12],[0,-2,4.2,.12],[2.1,0,.12,4],[-2.1,0,.12,4]])T.box(n,2.6,r,`#c8935a`,{at:[a+e,s+1.3,-1.5+t]});for(let e of[-1,1])T.box(1.7,.1,4,`#d9a870`,{at:[a+e*2.75,s+2.35,-1.5],rot:[0,0,e*-32]});T.box(.9,.7,.02,`#ff8fa8`,{at:[a,s+1.3,.57]})}else if(u){for(let t=0;t<14;t++){let n=t/14*I,r=e.r(.6,1.1);T.ball(r,r4(`#5a4b3c`,e.r(-.2,.15)),{at:[a+Math.cos(n)*1.9,s+.1,-1.5+Math.sin(n)*1.9],s:[1,.7,1],rot:[e.r(0,90),0,0],detail:1})}T.box(1.5,2,.4,`#8d9299`,{at:[a-t*.2,s+1,-4],rot:[-8,0,6]}).cyl(.75,.75,.4,`#8d9299`,{at:[a-t*.3,s+2,-4.1],rot:[82,0,0],seg:16}),E.y=s+.2}else T.cyl(1.7,2,.8,g,{at:[a,s+.4,-1.5],seg:20}).cyl(1.3,1.5,.9,h,{at:[a,s+1.1,-1.5],seg:20}).torus(1.75,.09,`#ff5a2a`,{at:[a,s+.78,-1.5],rot:[90,0,0],glow:2,seg:28});i.add(T.done());let D=new L,O=new L,k=new L(t*.8,1,-.2),A=new L,j=l?3:2.75,M=e.dir(e.s0,0,0,-1),N=e.dir(e.s0,0,1,0).y<.8?0:sn(M.y/Math.max(.2,Math.hypot(M.x,M.z)),-1.2,1.2);e.on(n=>{let r=l8(n,n.riding?e.tta(n):9),i=!n.riding,a,o,s;i?(a=5.2+Math.sin(n.time*1.2)*.5,o=t*.6,s=.55+.3*Math.sin(n.time*1.7)):l?(a=u8(r,[[1.5,6.4],[1.1,7],[.78,.75],[.6,.75],[.24,4.2],[-.4,4.2],[-1,6]]),o=t*u8(r,[[1.5,1.5],[.78,.1],[.5,.1],[.2,1.2]]),s=u8(r,[[1.1,.1],[.75,.75],[.6,.9],[.3,.2]])):(a=u8(r,[[1.4,7],[.95,7.6],[.5,7.2],[.12,j],[-.05,j],[-.45,6.6]]),o=t*u8(r,[[1.4,1.6],[.5,1.2],[.14,0]]),s=u8(r,[[1.4,.3],[.9,.05],[.42,.02],[.13,1],[-.05,1],[-.3,1.75],[-1,1.2]])),c.position.set(o,a- -.8*N,-.8),c.rotation.set(Math.atan(N),i?-t*.5:0,t*(i?.12:.1*r3(a,j,7)));let d=s<.3||i?.13:.02;b.forEach((e,t)=>e.j.forEach((r,i)=>{let a=Math.sin(n.time*6+e.ph+i*.7)*d;r.rotation.x=(l?[.12+s*.5,.1+s*.55][i]:[.1+s*.95,.12+s*(t===4?.5:.42),.1+s*.32][i]+(s>1?(s-1)*.9:0))+a})),A.set(t*(l?1.9:u?1.7:2.2),.45,0).applyQuaternion(c.quaternion).add(c.position),d4(E,A,6,6.4,k,O),u4(C,E,O,6),u4(w,O,A,6.4),D.copy(A),e.cue(n,`a`,e.s0,1.3)&&n.fx.sound(l?`meow`:u?`creak`:`robot`,{at:e.pt(e.s0,t*3,5)}),e.cue(n,`w`,e.s0,l?1:.45)&&n.fx.sound(`whoosh`,{rate:.65}),l&&e.cue(n,`h`,e.s0,.78)&&(n.fx.sound(`hammer`,{rate:1.2}),n.fx.shake(.9,.4)),e.cue(n,`g`,e.s0,.1)&&(n.fx.shake(.8,.4),l||n.fx.sound(u?`clank`:`hammer`,{rate:1.3}),n.fx.darkness(.4))})},rx=e=>{let t=e.by(6,Math.min(12,Math.max(6,Math.round(e.len/5)))),n=new tr([[.02,1.02],[.34,.98],[.58,.8],[.7,.5],[.73,.1],[.78,-.35],[.86,-.85],[.95,-1.35]].map(([e,t])=>new an(e,t)).reverse(),e.by(24,36)),r={uM:{value:.4}},i=Y({blend:!0,depthWrite:!0,side:2,u:r,pars:`varying vec3 vS; varying float vR;`,vert:`vR=instanceMatrix[3].x*.7+instanceMatrix[3].z; vS=position; float q=smoothstep(.6,-1.3,position.y); float an=atan(position.x,position.z); p.xz*=1.+q*(.13*sin(an*6.+uTime*3.+vR)+.06*sin(an*3.-uTime*2.)); p.y+=q*.16*sin(an*5.+uTime*4.+vR); p.z-=q*q*.7; p.x+=q*.16*sin(uTime*2.6+vR-position.y*2.);`,frag:`vec3 V=normalize(cameraPosition-vW); float e=abs(dot(V,normalize(vN))); col=mix(vec3(.55,.78,1.15),vec3(.93,.98,1.06),smoothstep(.1,.8,e))*(.78+.3*smoothstep(-1.,1.,vS.y)); a=mix(.95,.72,e)*smoothstep(-1.42,-.7,vS.y+.12*sin(vS.x*9.+uTime*3.));
      if(vS.z>0.){ vec2 f=vS.xy; float bl=step(.06,fract(uTime*.31+vR)); vec2 l=(f-vec2(-.235,.5))/vec2(.115,.17*bl+.01), r=(f-vec2(.235,.5))/vec2(.115,.17*bl+.01); float ey=min(length(l),length(r)); vec2 mm=(f-vec2(0.,.12-uM*.1))/vec2(.13+.07*uM,.07+.24*uM); float d=min(ey,length(mm)); float k=smoothstep(1.,.86,d); col=mix(col,vec3(.035,.02,.08),k); a=max(a,k*.95); col+=vec3(1.2,.12,.1)*smoothstep(.42,.2,ey)*k*uM; vec2 c1=(abs(f)-vec2(.42,.27))/vec2(.09,.05); col=mix(col,vec3(1.,.55,.7),smoothstep(1.,.5,length(c1))*.6); }`}),a=Array.from({length:t},(n,r)=>({s:e.s0+(r+.6)/t*e.len,thru:r%3==1,x:(r%2?1:-1)*e.r(1.9,3),y:e.r(.8,2.6),ph:e.r(0,9),z:e.r(1.15,1.6)})),o=m4(e,n,i,t,(t,n)=>{let r=new R;return e.move(r,a[t].s),n.position.set(a[t].x,a[t].y,0),r.matrix});o.frustumCulled=!1,o.renderOrder=6;let s=m4(e,new Z().raw(Q([{at:[.55,.2,.2],w:.17,h:.17},{at:[.8,.3,.55],w:.13,h:.13},{at:[.82,.16,.85],w:.09,h:.1},{at:[.8,.02,.95],w:.02,h:.02}],{seg:8,color:`#dff0ff`})).raw(Q([{at:[-.55,.2,.2],w:.17,h:.17},{at:[-.8,.3,.55],w:.13,h:.13},{at:[-.82,.16,.85],w:.09,h:.1},{at:[-.8,.02,.95],w:.02,h:.02}],{seg:8,color:`#dff0ff`})).geometry(),new en({vertexColors:!0,transparent:!0,opacity:.85}),t,()=>void 0);s.frustumCulled=!1,s.userData.pass=!0;let c=o6(e.s0+2,e.s1-1,5).flatMap((t,n)=>[-1,1].map(r=>{let i=e.pt(t,r*(2.6+n%2*.7),.4+n%3*.5);return t6([i.x,i.y,i.z],.7,1.5,{n:2})})),l=_y({rep:1.4,card:!0,hot:`#9fe8ff`,cool:`#2f5bff`,speed:.6,gain:1.1});e.add($(n6(c),l,9));let u=new X({n:Math.round(e.len*e.by(.25,.8)),near:[2.5,7],shape:`smoke`,alpha:.28,sway:.8,fin:.3,fout:.3,init:(t,n)=>{e.pt(e.r(e.s0,e.s1),e.r(-5,5),e.r(-1.6,.2),0,n.p),e.dir(e.s0,e.r(-.4,.4),.1,.3,n.v),n.c.set(`#b7c9dc`),n.life=6,n.delay=e.r(0,9),n.size=e.r(1.4,2.6),n.spin=.1}});e.add(u.mesh);let d=new R,f=new _n,p=new ni;e.on(t=>{let n=9;if(a.forEach((r,i)=>{let a=r.x+Math.sin(t.time*.9+r.ph)*.5,c=r.y+Math.sin(t.time*1.5+r.ph)*.3,l=r.s,u=Math.sin(t.time*1.1+r.ph)*.15,m=r.z,h=0;if(t.riding){let o=e.tta(t,r.s),s=r3(o,1.1,.12);n=Math.min(n,Math.abs(o)),l=r.s+sn(o,-.3,1.4)*7,c=ui(-3.5,c,r3(o,2.1,1.3)),r.thru?(a=ui(a,0,s),c=ui(c,m2-.25,s),m*=1+.25*s):(a=ui(a*1.5,Math.sign(r.x)*1.95,s),h=-Math.sign(r.x)*.5*s),u*=1-s,e.cue(t,`g`+i,r.s,.5)&&i%2==0&&t.fx.sound(`ghost`,{at:e.pt(r.s,a,c),rate:e.r(.85,1.25)}),r.thru&&e.cue(t,`p`+i,r.s,.02)&&(t.fx.tint(`#bfe0ff`,.45,.5),t.fx.shake(.35,.3),t.fx.sound(`ice`,{gain:.35,rate:.7}))}else h=.5;e.move(d,sn(l,0,e.track.length)),f.position.set(a,c,0),f.rotation.set(0,h,u),f.scale.setScalar(m),f.updateMatrix(),p.multiplyMatrices(d.matrix,f.matrix),o.setMatrixAt(i,p),s.setMatrixAt(i,p)}),o.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,r.uM.value=t.riding?.25+.95*r3(n,.75,.2):.45+.3*Math.sin(t.time*2),t.riding){let n=e.inside(t,14);n>0&&(t.fx.darkness(.5*n),t.fx.fog(`#8ea6b8`,.22*n),t.fx.reverb(.5*n))}})},ix=e=>{let t=e.at(e.s0),n=new Z,r=`#241a2b`,i=`#4b3a34`,a=[];for(let e of[-1,1]){n.raw(Q([{at:[e*4.6,-1.6,0],w:.75,h:.75},{at:[e*4.4,1.5,.1],w:.5,h:.5},{at:[e*4.7,4.4,-.1],w:.42,h:.42},{at:[e*3.6,7.2,0],w:.33,h:.33},{at:[e*1.4,8.7,0],w:.22,h:.22},{at:[e*-.6,8.5,.15*e],w:.08,h:.08}],{seg:8,sub:4,up:[0,0,1],color:i,paint:(e,t,n)=>{n.multiplyScalar(.75+.35*Math.sin(t*4+e*16))}}),`solid`);for(let[t,r,a,o]of[[4.2,2.2,1.6,.6],[2.2,1.6,1.9,-.8],[6.4,1.5,2.2,.5]])n.raw(Q([{at:[e*4.55,t,0],w:.2,h:.2},{at:[e*(4.55+r*.55),t+a*.4,o*.6],w:.12,h:.12},{at:[e*(4.55+r),t+a,o],w:.02,h:.02}],{seg:6,sub:3,up:[0,0,1],color:i}),`solid`)}for(let e of[-1,1])a.push([e*4.35,2.9,0],[e*4.5,5.3,0],[e*3.1,7.6,0]);a.push([-.05,8.6,0]),a=a.sort((e,t)=>e[0]-t[0]);let o=[0,5.6,0],s=new Z,c=`#eef4ff`;a.forEach(e=>s.rod(o,e,.022,c,{seg:4,glow:1}));for(let e=1;e<8;e++)for(let t=0;t<a.length-1;t++){let n=e/8,r=a[t],i=a[t+1],l=e=>[ui(o[0],e[0],n),ui(o[1],e[1],n),0],u=l(r),d=l(i),f=[(u[0]+d[0])/2*.93,ui((u[1]+d[1])/2,o[1],.07),0];s.rod(u,f,.014,c,{seg:3,glow:1}).rod(f,d,.014,c,{seg:3,glow:1})}t.add(s.done({shadow:!1}),n.done());let l=e.at(e.s0,`up`),u=new Z;for(let t of[-1,1])e3(e,u,e.s0,t*4.6,-1.5,{r:.55,color:i});l.add(u.done());let d=new R;t.add(d);let f=new Z;f.raw(Q([{at:[0,.75,-2.35],w:.2,h:.22},{at:[0,.75,-1.9],w:.75,h:.8},{at:[0,.65,-1.1],w:1.12,h:1.1},{at:[0,.35,-.4],w:.8,h:.75},{at:[0,.05,0],w:.28,h:.28}],{seg:16,sub:5,color:r,paint:(e,t,n)=>{let r=Math.abs(Math.cos(t))*1.1,i=Math.abs((e-.5)*3.2);Math.sin(t)>0&&(r<.52-Math.abs(i-.55)*.9||r<.1)&&n.set(`#ff3a2a`)}}),`smooth`).raw(Q([{at:[0,0,-.15],w:.4,h:.36},{at:[0,.05,.35],w:.68,h:.55},{at:[0,.02,.85],w:.6,h:.5},{at:[0,-.02,1.15],w:.34,h:.3}],{seg:14,sub:4,color:`#33253d`}),`smooth`);for(let[e,t,n,r]of[[.16,.2,1.12,.15],[.42,.24,.98,.11],[.12,.44,.96,.08],[.33,.45,.82,.075]])for(let i of[-1,1])f.sphere(r,`#ff2414`,{at:[e*i,t,n],glow:2.4,seg:10}).sphere(r*.3,`#ffffff`,{at:[e*i+r*.3,t+r*.4,n+r*.8],glow:2,seg:5});for(let e of[-1,1])f.raw(Q([{at:[e*.17,-.12,1.1],w:.15,h:.15},{at:[e*.23,-.42,1.3],w:.12,h:.12},{at:[e*.12,-.85,1.28],w:.015,h:.015}],{seg:7,color:`#1a1020`,belly:`#ff7a3a`}),`smooth`);d.add(f.done());let p=new Z,m=[[.35,0,0],[1.35,1,0],[2.35,.35,0],[2.75,-1,0]];for(let e=0;e<3;e++)p.raw(Q([{at:m[e],w:.13-e*.025,h:.13-e*.025,c:e%2?`#ff7a3a`:r},{at:m[e].map((t,n)=>ui(t,m[e+1][n],.35)),w:.15-e*.03,h:.15-e*.03,c:r},{at:m[e+1],w:e===2?.02:.1-e*.02,h:e===2?.02:.1-e*.02,c:e===2?`#0d0810`:`#ff7a3a`}],{seg:6,sub:2,up:[0,0,1]}),`smooth`);let h=m4(e,p.geometry(),dy,8,()=>void 0,{shadow:!0,parent:d});h.frustumCulled=!1;let g=$(new x(.035,.035,1,5).translate(0,.5,0),new en({color:`#eef4ff`}));t.add(g);let _=e.by(4,6),v=m4(e,new Z().ball(.24,r,{detail:1}).ball(.14,`#ff5a3a`,{at:[0,.02,.24],detail:1}).geometry(),dy,_,()=>void 0,{parent:t}),y=m4(e,new x(.012,.012,1,3).translate(0,.5,0),new en({color:`#dfe8f6`}),_,()=>void 0,{parent:t});v.frustumCulled=y.frustumCulled=!1;let b=new _n,S=new a3(6,13,.32);e.on(t=>{let n=t.riding?e.tta(t):9,r=l8(t,n),i=t.riding?u8(r,[[1.75,6.4],[1.35,1.5],[.36,1.5],[.11,4.5],[-.5,4.5],[-1.2,1.6]]):3.3+.5*Math.sin(t.time*.9),a=t.riding?Math.max(n<.09&&n>-2&&r>-.5?4.3:.9,S.to(i,t.dt)):S.x=i;d.position.y=a,d.rotation.set(-.12+.1*Math.sin(t.time*2.1),t.riding?.15*Math.sin(t.time*1.3):.5,.06*Math.sin(t.time*1.7));let o=t.riding?n3(n,.95,.5,.2):0;g.position.set(0,a+.4,-.2),g.scale.y=Math.max(.01,8.6-a-.4);for(let e=0;e<8;e++){let n=e%2?1:-1,r=e>>1,i=Math.sin(t.time*(7+o*9)+e*1.9)*(.1+.16*o);b.position.set(0,.05,.62-r*.24),b.rotation.set(0,(n>0?0:Math.PI)-n*(.95-r*.62)-i*.6,0),b.rotateZ(.1+i+o*.45*(r<2)),b.scale.setScalar(r===1||r===2?.92:1.05),b.updateMatrix(),h.setMatrixAt(e,b.matrix)}h.instanceMatrix.needsUpdate=!0;for(let e=0;e<_;e++){let n=(e%2?1:-1)*(1.95+(e>>1)*.75),r=2.2+Math.sin(t.time*1.4+e*2)*.9,i=6.4+e%3*.3;b.rotation.set(0,Math.sin(t.time+e),0),b.position.set(n,r,.1),b.scale.setScalar(1),b.updateMatrix(),v.setMatrixAt(e,b.matrix),b.rotation.set(0,0,0),b.scale.set(1,i-r,1),b.updateMatrix(),y.setMatrixAt(e,b.matrix)}v.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=!0,e.cue(t,`d`,e.s0,1.7)&&t.fx.sound(`creak`,{rate:1.4}),e.cue(t,`s`,e.s0,1.35)&&(t.fx.sound(`ghost`,{rate:1.7,gain:.6}),t.fx.shake(.4,.3)),e.cue(t,`u`,e.s0,.34)&&t.fx.sound(`whoosh`,{rate:1.5}),e.cue(t,`p`,e.s0,.02)&&(t.fx.shake(.4,.3),t.fx.darkness(.4)),t.riding&&n<2&&n>-.3&&t.fx.darkness(.25)}),e.onReset(()=>{S.x=6,S.v=0})},ax=e=>{let t=e.side,n=e.size,r=1.95*n,i=f4(e),a=i.o,o=t*(1.5+r*1.14),s=1.3+.35*r,c=-1.2,l=o+t*.9*r,u=Math.max(i.low(l,c-r),-5-2*n),d=`#7a3f86`,f=`#3d1c4a`,p=new R;a.add(p),i.stand(l,c-r*.8,u,1.6*r);let m=new R;p.add(m);let h=new pi(r,40,28),g=Y({u:{uR:{value:r}},pars:`varying vec3 vS;`,vert:`vS=position/uR;`,frag:`float fr=acos(clamp(vS.z,-1.,1.)); float an=atan(vS.y,vS.x); vec3 L=normalize(vec3(.35,.8,.45)); float l=.62+.42*dot(normalize(vN),L); vec2 q=vec2(an*3.,fr*2.2); float w=vn(q*2.5)*1.3; float v=smoothstep(.055,.0,abs(fract(an*2.6+w*.55+vn(q*5.)*.2)-.5)*.6)+.7*smoothstep(.05,.0,abs(vn(q*3.5+4.)-.5)); v*=smoothstep(.75,1.7,fr); col=mix(vec3(.96,.93,.86),vec3(.78,.05,.06),clamp(v+.3*smoothstep(1.2,2.6,fr),0.,1.)); col*=l*1.1; vec3 V=normalize(cameraPosition-vW); col+=pow(max(0.,dot(reflect(-V,normalize(vN)),L)),40.)*.8;`});m.add($(h,g)),m.children[0].castShadow=!0;let _=((e,t)=>{let n=new pi(e,36,8,0,I,0,.62).rotateX(Math.PI/2),r={uP:{value:.4},uR:{value:e}},i=$(n,Y({u:r,blend:!0,depthWrite:!0,pars:`varying vec3 vS;`,vert:`vS=position/uR;`,frag:t}));return m.add(i),r})(r*1.012,`float r=length(vS.xy)/.58, an=atan(vS.y,vS.x); float f=vn(vec2(an*14.,r*2.5))*.6+vn(vec2(an*40.,r*4.))*.4; col=mix(vec3(1.,.72,.05),vec3(1.,.2,.02),smoothstep(.35,.95,r))*(.55+1.0*f)*1.25; col=mix(col,vec3(.16,.02,.02),smoothstep(.86,.99,r)); float px=abs(vS.x)/(.05+.5*uP)/1.15, py=abs(vS.y)/.5; float pu=length(vec2(px,mix(py,abs(vS.y)/(.05+.5*uP)/1.15,smoothstep(.35,.9,uP)))); col=mix(vec3(.01,0.,.015),col,smoothstep(.93,1.03,pu)); vec2 h=vS.xy-vec2(.19,.23); col+=vec3(2.)*smoothstep(.095,.07,length(h))+vec3(.8)*smoothstep(.05,.03,length(vS.xy+vec2(.2,.2))); a=smoothstep(1.,.985,r);`),v=e=>{let t=new R,n=new Z,i=r*1.09,a=new pi(i,30,9,0,I,0,Math.PI/2),o=new Float32Array(a.attributes.position.count*3),s=new O(d),c=new O(f),l=new O;for(let e=0;e<o.length/3;e++){let t=a.attributes.position.getY(e)/i;l.copy(c).lerp(s,de(t*3.2)).multiplyScalar(.85+.3*Math.sin(t*26)*(1-t)),l.toArray(o,e*3)}if(a.setAttribute(`color`,new ue(o,3)),n.raw(a,`smooth`).torus(i,.09*r,f,{rot:[90,0,0],seg:36,tubeSeg:8,smooth:!0}),e>0)for(let e=0;e<9;e++){let t=(e-4)/4;n.raw(Q([{at:[Math.sin(t)*i,0,Math.cos(t)*i],w:.06*r,h:.06*r},{at:[Math.sin(t)*i*1.22,.1*r,Math.cos(t)*i*1.22],w:.035*r,h:.035*r},{at:[Math.sin(t)*i*1.36,.32*r,Math.cos(t)*i*1.34],w:.004,h:.004}],{seg:6,sub:3,color:`#150a1a`}),`smooth`)}let u=n.build({materials:{smooth:new ii({vertexColors:!0,roughness:.45,side:2})}});return e<0&&(u.rotation.z=Math.PI),t.add(u),p.add(t),t},y=v(1),b=v(-1),x=new a4(6,8,[{w:.95*r,h:.95*r},{w:.5*r,h:.5*r},{w:.36*r,h:.36*r},{w:.42*r,h:.42*r},{w:.62*r,h:.62*r}],{seg:12,sub:6,color:d,belly:`#b0608f`,paint:(e,t,n)=>{n.multiplyScalar(.8+.3*Math.sin(e*60))}});x.up.set(0,0,1),a.add(x.mesh);let S=i.W.clone().invert(),C=[[1.9,.6,.32],[2.5,-4.6,.42],[2.2,3.6,.36],[3.4,-8,.5]].map(([n,o,s],l)=>{let f=r*s,p=t*(1.5+f*1.2)+t*(n-1.9)*.6+(l===2?t*1.7:0)-(l===1?t*.3:0),m=l===1?2.9:.2+l*.45,h=new R,g=c+o,_=e.pt(sn(e.s0-g,0,e.track.length),p,m).applyMatrix4(S);h.position.copy(_),a.add(h);let v=o3(f,{iris:[`#ff5a2a`,`#3fd0ff`,`#7bff5a`,`#ffd21f`][l],slit:l%2==0,glow:1.1});h.add(v);let y=new Z().dome(f*1.1,d,{smooth:!0,seg:18}).done();h.add(y);let b=Math.max(i.low(_.x+t*.8,_.z),u),x=new Z().raw(Q([{at:[_.x+t*1.1,Math.max(b,_.y-6),_.z-.5],w:f*.6,h:f*.6},{at:[_.x+t*.9,ui(b,_.y,.5),_.z-.9],w:f*.3,h:f*.3},{at:[_.x,_.y,_.z-f*.6],w:f*.5,h:f*.5}],{seg:8,sub:5,up:[0,0,1],color:d}),`smooth`);return a.add(x.done()),{G:h,b:v,l:y,i:l}}),w=new L(l,u-.3,c-r*.8),T=new L,E=new L,D=new L,k=0;e.on(n=>{let i=n.riding?e.tta(n):9,a=n.riding?u8(i,[[2.6,.12],[1.5,.2],[1.25,1.12],[1,1],[.02,1.15],[-.6,1],[-1.6,.3]]):.92+.06*Math.sin(n.time*1.7);k=n.riding?0:Math.max(0,1-Math.abs((n.time+1.2)%4.1-.15)*9);let l=a*(1-k),u=n.riding?u8(i,[[.9,0],[.18,1],[-.2,1],[-1,0]]):0;p.position.set(o+Math.sin(n.time*.9)*.1,s+Math.sin(n.time*1.3)*.16,c+u*.5),p.rotation.y=-t*(n.riding?.35+.35*u:0),p3(m,n.head,.95),y.rotation.x=(-6-48*l)*ex,b.rotation.x=(4+40*l)*ex,_.uP.value=n.riding?u8(i,[[1.3,.12],[.8,.1],[.12,.85]]):.3+.1*Math.sin(n.time*1.1),D.set(0,-.35*r,-.75*r).applyQuaternion(p.quaternion).add(p.position),T.copy(w).add(E.set(t*.7*r,(D.y-w.y)*.55,0)),E.copy(D).add(ox.set(t*.5*r,-.9*r,-1.1*r)),x.bezier(w,T,E,D).pose();for(let e of C){let t=n.riding?r3(i,1.2-e.i*.14,1-e.i*.14):1;e.l.rotation.x=(4-62*t*(1-Math.max(0,1-Math.abs((n.time+e.i*1.3)%3.3-.15)*9)))*ex,p3(e.b,n.head,.9),e.l.visible=!0}e.cue(n,`o`,e.s0,1.35)&&(n.fx.sound(`gulp`,{rate:.7,at:e.pt(e.s0,t*3,1)}),n.fx.sound(`ghost`,{rate:.6,gain:.6}));for(let t=0;t<3;t++)e.cue(n,`h`+t,e.s0,1.1-t*.42)&&(n.fx.sound(`heartbeat`),n.fx.shake(.25,.15));e.cue(n,`p`,e.s0,.02)&&(n.fx.sound(`whoosh`,{rate:.8}),n.fx.tint(`#c01020`,.22,.6),n.fx.shake(.4,.3))})},ox=new L,sx={mouth:tx,hand:nx,ghosts:rx,spider:ix,eye:ax},cx=Math.PI/180,lx=e=>{let t=e.size,n=e.p.color??5,r=n===9?`#ff5fb0`:n===8?`#e9eef7`:t4(n),i=n===8?`#ff8a1f`:`#f4f6fb`,a=`#3a4156`,o=`#ffc21f`,s=`#8d97ad`,c=f4(e),l=c.o,d=2.6+1.15*t,f=Math.max(Math.max(c.low(d),c.low(-d)),-4.6*t-1),p=Math.max(3.4+1.9*t,f+5*t),m=1.6+1.15*t,h=1.6+1.6*t;for(let e of[-1,1]){c.stand(e*d,0,f,1.9*t);let n=new Z(`metal`),s=p-f,u=e=>f+s*e,m=e*d*.92;n.box(1.7*t,.55*t,2.7*t,r,{at:[e*d,f+.3*t,.25*t]}).box(1.8*t,.22*t,2.8*t,a,{at:[e*d,f+.12*t,.25*t]}).box(1.3*t,.5*t,1.4*t,i,{at:[e*d,f+.75*t,-.1*t]}).raw(e6(1.6*t,.3*t,`#ffd21f`,`#17171d`,.3*t),`metal`,{at:[e*d,f+.42*t,1.62*t]}),n.rod([e*d,u(.1),0],[m,u(.5),.12*t],.3*t,a,{seg:10}).rod([m,u(.5),.12*t],[e*1.25*t,u(1.02),0],.32*t,a,{seg:10});let h=(e,t,r,i)=>{let a=new L(...t).sub(new L(...e)),o=a.length(),s=new ai(r,o,r*1.15);s.applyQuaternion(new k().setFromUnitVectors(new L(0,1,0),a.normalize())),s.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),n.add(s,i)};h([e*d,u(.16),0],[ui(e*d,m,.85),u(.42),.1*t],.98*t,r),h([ui(e*d,m,.2),u(.2),.28*t],[ui(e*d,m,.8),u(.38),.34*t],.55*t,i),h([ui(m,e*1.25*t,.2),u(.6),.1*t],[ui(m,e*1.25*t,.8),u(.92),.02*t],.9*t,i),n.cyl(.55*t,.55*t,1.2*t,o,{at:[m,u(.5),.12*t],rot:[0,0,90],seg:18}).cyl(.3*t,.3*t,1.34*t,a,{at:[m,u(.5),.12*t],rot:[0,0,90],seg:12}).box(.5*t,.75*t,.24*t,r,{at:[m,u(.5),.72*t],rot:[-8,0,0]}),l.add(n.done())}let g=new R;g.scale.setScalar(t),l.add(g);let _=new Z(`metal`);_.box(3.1,.75,1.5,a,{at:[0,.1,0]}).box(1.1,1,1.7,r,{at:[0,.02,.06]}).cyl(.75,.9,.7,s,{at:[0,.8,0],seg:14}).extrude([[-1.5,0],[1.5,0],[2.35,1.2],[2.25,2.6],[1.3,3],[-1.3,3],[-2.25,2.6],[-2.35,1.2]],1.9,r,{at:[0,1.1,0],bevel:.14}).extrude([[-1.1,.25],[1.1,.25],[1.55,1.25],[1.3,2.4],[-1.3,2.4],[-1.55,1.25]],.3,i,{at:[0,1.1,1.08],bevel:.05}),_.cyl(.62,.62,.2,a,{at:[0,2.55,1.3],rot:[90,0,0],seg:24}).cyl(.48,.48,.24,`#6ff2ff`,{at:[0,2.55,1.32],rot:[90,0,0],seg:24,glow:2.4}).box(.26,1,.1,o,{at:[-1,1.75,1.3],rot:[0,0,24]}).box(.26,1,.1,o,{at:[1,1.75,1.3],rot:[0,0,-24]});for(let e of[-1,1])_.cyl(.95,.95,1.15,i,{at:[e*2.75,3.15,0],rot:[0,0,90],seg:20}).cyl(.7,.7,1.25,r,{at:[e*2.78,3.15,0],rot:[0,0,90],seg:20}).cyl(.4,.55,1.7,s,{at:[e*1.1,3.6,-1.2],rot:[-24,0,e*-12],seg:14}).cyl(.3,.3,.1,`#ff8a2a`,{at:[e*1.3,4.4,-1.54],rot:[-24,0,e*-12],seg:14,glow:2.4});_.box(1.9,1.7,.8,a,{at:[0,2.5,-1.3]}),g.add(_.done());let v=new R;v.position.set(0,4.35,.15),g.add(v);let y=new Z(`metal`);y.cyl(.4,.5,.5,a,{at:[0,-.15,0],seg:12}).extrude([[-.85,0],[.85,0],[1.05,.5],[.92,1.35],[.5,1.62],[-.5,1.62],[-.92,1.35],[-1.05,.5]],1.4,i,{at:[0,.05,0],bevel:.1}).box(1.72,.5,.2,`#17203a`,{at:[0,.98,.78]}).box(1,.32,.22,s,{at:[0,.32,.78]});for(let e=-2;e<=2;e++)y.box(.07,.24,.05,a,{at:[e*.18,.32,.9]});y.extrude([[-.16,0],[.16,0],[.1,.95],[-.1,.95]],1.1,r,{at:[0,1.6,0]});for(let e of[-1,1])y.cyl(.34,.34,.24,r,{at:[e*1.1,.85,0],rot:[0,0,90],seg:16}).rod([e*1.2,.95,0],[e*1.5,2.1,-.2],.05,s).sphere(.12,`#ff3a2a`,{at:[e*1.5,2.15,-.2],glow:2.4,seg:8});v.add(y.done());let b=new en({vertexColors:!0}),S=$(new Z().box(.52,.22,.1,`#ffe14a`,{at:[-.42,.98,.88],rot:[0,0,-10],glow:1}).box(.52,.22,.1,`#ffe14a`,{at:[.42,.98,.88],rot:[0,0,10],glow:1}).geometry(),b);v.add(S);let C=t2(`#ffe14a`,{gain:.55,power:1.2}),w=$(new x(.15,1.5,13,16,1,!0).translate(0,-6.5,0).rotateX(-Math.PI/2),C,8);{let e=w.geometry.attributes.uv;for(let t=0;t<e.count;t++)e.setY(t,1-e.getY(t))}w.position.set(0,.98,.8),w.frustumCulled=!1,v.add(w);let T=2.9*t,E=2.9*t,D=[-1,1].map(e=>{let n=new Z(`metal`).cyl(.4,.4,2.7,a,{at:[0,0,1.4],rot:[90,0,0],seg:12}).box(.95,.95,1.6,r,{at:[0,0,1.45]}).sphere(.58,o,{at:[0,0,2.9],seg:14}).done(),c=new Z(`metal`).cyl(.42,.42,2.6,a,{at:[0,0,1.4],rot:[90,0,0],seg:12}).extrude([[-.6,-.55],[.6,-.55],[.8,.1],[.55,.65],[-.55,.65],[-.8,.1]],2,i,{at:[0,0,1.6],bevel:.06}).box(1.3,.3,1.5,r,{at:[0,.66,1.6]}).box(.2,.12,1.2,`#6ff2ff`,{at:[0,.84,1.6],glow:2}).done(),u=new Z(`metal`).box(1.35,1.25,1.1,a,{at:[0,0,.6]}).box(1.5,.5,.7,r,{at:[0,.55,.5]}).box(.45,.7,.5,s,{at:[-e*.8,.1,.75]});for(let e=0;e<4;e++)u.box(.31,1.1,.55,s,{at:[-.51+e*.34,-.02,1.25]});let d=u.done();for(let e of[n,c,d])e.scale.setScalar(t),l.add(e);return{e,u:n,f:c,hd:d,T:new L,E:new L,S:new L,P:new L(e,-.5,-1.2)}}),O=$(new u(.72,1,40).rotateX(-Math.PI/2),Y({add:!0,occ:.3,side:2,u:{uK:{value:0}},frag:`col=vec3(1.,.8,.45)*uK*.8;`}),7);O.visible=!1,l.add(O);let A=9,j=[-1,1].map(t=>{let n=new X({n:e.by(16,40),shape:`smoke`,loop:!1,drag:2,alpha:.55,init:(n,r)=>{let i=e.r(0,I);r.p.set(t*m,.1,h).applyMatrix4(c.W),r.v.set(Math.cos(i)*e.r(3,8),e.r(.5,3),Math.sin(i)*e.r(3,8)),r.c.set(`#d8d2c6`),r.life=e.r(.5,1.2),r.size=.5,r.grow=3,r.spin=e.r(-2,2)}});return e.add(n.mesh),n}),M=new L,N=new L;e.on(n=>{let r=n.riding?e.tta(n):9,i=l8(n,r),a=Math.sin(n.time*1.4),o=n.riding?n3(r,1.9,.6,-1.5):0;g.position.set(0,p+a*.05*t,0),g.rotation.set(.05+.16*o,n.riding?.12*Math.sin(r*5)*o:0,0),g.updateMatrix(),v.rotation.set(0,0,0),p3(v,n.head,.9);let s=n.riding?r<1.9&&r>-1?2.2+1.2*Math.sin(n.time*22):1.2:1.8;b.color.setScalar(s),C.u.uK.value=n.riding?n3(r,2.2,1.3,.05):0,w.visible=C.u.uK.value>.02,D.forEach((a,o)=>{let s=o===0?.78:.4,c=n.riding?u8(i,[[s+.95,0],[s+.4,1],[s+.2,1],[s,0]]):0,l=n.riding?u8(i,[[s+.2,0],[s,1],[s-.02-(o?.45:.6),1],[-.9,0]]):0,u=n.riding?u8(r,[[-.75,0],[-1.3,1],[-3,1],[-4,0]]):0;a.S.set(a.e*3.15,3.1,0).applyMatrix4(g.matrix),a.T.set(a.e*(d+1.5*t),p-.9*t+.12*t*Math.sin(n.time*1.4+o),1.4*t),M.set(a.e*(3.2+1.2*t),p+6.4*t,1.2*t),a.T.lerp(M,Math.max(c,u)),M.set(a.e*m,.75*t+.05,h-.5*t),a.T.lerp(M,l),d4(a.S,a.T,T,E,a.P,a.E),u4(a.u,a.S,a.E),a.u.scale.z=t*(a.S.distanceTo(a.E)/(2.9*t)),u4(a.f,a.E,a.T),a.f.scale.z=t*(a.E.distanceTo(a.T)/(2.9*t)),N.copy(a.T).sub(a.E).normalize(),l>.3&&N.lerp(M.set(0,-1,.15),l),M.copy(a.T).add(N),u4(a.hd,a.T,M,0,ux),e.cue(n,`p`+o,e.s0,s)&&(A=0,O.position.set(a.e*m,.05,h),j[o].fire(),n.fx.sound(`hammer`,{rate:.7}),n.fx.sound(`boom`,{gain:.7}),n.fx.shake(1.1,.45),n.fx.burst(e.pt(e.s0,a.e*m,.3,h),{count:34,colors:[`#ffd27a`,`#ff9a3c`],speed:8,up:4,size:.06,life:.7,glow:3}))}),A+=n.dt,O.visible=A<.4,O.scale.setScalar(.8+A*9),O.material.uniforms.uK.value=Math.max(0,1-A*2.5),e.cue(n,`r`,e.s0,2)&&n.fx.sound(`robot`,{at:e.pt(e.s0,0,6)}),e.cue(n,`w`,e.s0,.03)&&n.fx.sound(`whoosh`,{rate:.7}),e.cue(n,`y`,e.s0,-.55)&&n.fx.sound(`robot`,{rate:1.3})}),e.onReset(()=>{A=9,j.forEach(e=>e.clear())})},ux=new L(0,.2,1),dx={robot:lx,ufo:e=>{let t=f4(e),n=t.o,r=new R;n.add(r);let i=new Z(`metal`);i.lathe([[.02,-.75],[1.3,-.72],[2.4,-.5],[4.4,-.05],[4.75,.12],[4.4,.3],[2.6,.75],[1.7,1],[.02,1.02]],`#c9d3e6`,{seg:36,smooth:!0}).torus(4.72,.1,`#7a5cff`,{at:[0,.12,0],rot:[90,0,0],seg:48,glow:2}).torus(1.72,.1,`#5b6480`,{at:[0,1,0],rot:[90,0,0],seg:28}).torus(1.35,.16,`#7dffb0`,{at:[0,-.76,0],rot:[90,0,0],seg:30,glow:2.6}).cyl(1.2,1.2,.05,`#d8ffe6`,{at:[0,-.76,0],glow:2,seg:24});for(let e=0;e<3;e++){let t=e/3*I+.5;i.rod([Math.cos(t)*2.2,-.45,Math.sin(t)*2.2],[Math.cos(t)*2.9,-1.25,Math.sin(t)*2.9],.08,`#8d97ad`).sphere(.2,`#8d97ad`,{at:[Math.cos(t)*2.9,-1.3,Math.sin(t)*2.9],seg:8})}r.add(i.done());let a=new Z().raw(Q([{at:[0,.9,0],w:.42,h:.36},{at:[0,1.35,0],w:.28,h:.25},{at:[0,1.55,.02],w:.42,h:.38},{at:[0,1.95,.05],w:.66,h:.55},{at:[0,2.3,0],w:.5,h:.45},{at:[0,2.45,0],w:.12,h:.12}],{seg:14,sub:4,up:[0,0,1],color:`#6fe08a`,belly:`#4fc070`}),`smooth`);for(let e of[-1,1])a.sphere(.21,`#120a1c`,{at:[e*.27,1.93,.47],s:[.85,1.25,.6],rot:[0,0,e*22],smooth:!0,seg:12}).sphere(.05,`#ffffff`,{at:[e*.27+.05,2.03,.62],glow:1.6,seg:6}).rod([e*.2,2.35,0],[e*.38,2.75,0],.025,`#4fc070`).ball(.07,`#ffe14a`,{at:[e*.38,2.78,0],glow:2,detail:1});a.box(.3,.04,.04,`#120a1c`,{at:[0,1.62,.4]});let o=a.done();r.add(o),r.add($(new pi(1.66,24,12,0,I,0,Math.PI/2).translate(0,1,0),Y({blend:!0,side:2,frag:`vec3 V=normalize(cameraPosition-vW); float e=1.-abs(dot(V,normalize(vN))); col=mix(vec3(.55,.9,1.),vec3(1.),e); a=.1+.6*e*e+.5*smoothstep(.93,.98,dot(normalize(vN),normalize(vec3(-.4,.7,.6))));`}),7));let s=m4(e,new pi(.2,10,7),new en,16,(e,t)=>{let n=e/16*I;t.position.set(Math.cos(n)*3.85,.42,Math.sin(n)*3.85)},{parent:r,color:()=>{}}),c=new O,l=t2(`#7dffb0`,{gain:1.15,rings:.8,power:.9}),u=$(new x(1.25,3.5,9,36,1,!0).translate(0,-5.25,0),l,8);{let e=u.geometry.attributes.uv;for(let t=0;t<e.count;t++)e.setY(t,1-e.getY(t))}u.frustumCulled=!1,r.add(u);let d=$(new ne(3.6,36).rotateX(-Math.PI/2),Y({add:!0,occ:.2,side:2,u:{uK:{value:1}},frag:`float r=length(vUv-.5)*2.; col=vec3(.4,1.,.65)*uK*(.28*smoothstep(1.,.8,r)+.6*smoothstep(.12,.0,abs(fract(r*2.-uTime*.9)-.5))*r*(1.-r)*1.6);`}),7);n.add(d);let f=new X({n:e.by(26,60,90),glow:2.2,follow:!0,init:(t,n)=>{let r=e.r(0,I),i=e.r(.4,2.8);n.p.set(Math.cos(r)*i,-9,Math.sin(r)*i),n.v.set(-Math.cos(r)*i*.25,e.r(3,5),-Math.sin(r)*i*.25),n.c.set(e.rnd()<.6?`#9dffc8`:`#ffffff`),n.life=e.r(1.4,2.2),n.delay=e.r(0,9),n.size=e.r(.05,.13)}});r.add(f.mesh);let p=new R;n.add(p);let m=new Z,h=`#ffb3b8`;m.raw(Q([{at:[0,0,-1.05],w:.38,h:.42},{at:[0,.02,-.6],w:.56,h:.58},{at:[0,0,.3],w:.55,h:.58},{at:[0,.1,.8],w:.4,h:.45},{at:[0,.35,1.05],w:.24,h:.28}],{seg:14,sub:4,color:`#ffffff`,paint:(e,t,n)=>{Math.sin(e*13+1)*Math.sin(t*2.4+e*4)>.28&&n.set(`#26202c`)}}),`smooth`).raw(Q([{at:[0,.55,.95],w:.27,h:.28},{at:[0,.55,1.25],w:.3,h:.3},{at:[0,.42,1.6],w:.24,h:.2},{at:[0,.4,1.75],w:.2,h:.16}],{seg:12,color:`#ffffff`,paint:(e,t,n)=>{e>.62&&n.set(h)}}),`smooth`).ball(.24,h,{at:[0,-.5,-.5],detail:2,smooth:!0});for(let e of[-1,1]){m.ball(.15,`#26202c`,{at:[e*.4,.66,1.05],s:[1.4,.55,.5],detail:1}).cone(.07,.26,`#f0dfae`,{at:[e*.18,.92,1.08],rot:[0,0,e*-20],seg:6}).sphere(.075,`#120a1c`,{at:[e*.2,.66,1.44],seg:8}).sphere(.03,`#26202c`,{at:[e*.08,.46,1.77],seg:6});for(let t of[-.7,.55])m.rod([e*.32,-.35,t],[e*.5,-1.05,t+(t>0?.3:-.3)],.12,`#ffffff`,{r2:.09,seg:7}).cyl(.1,.12,.14,`#26202c`,{at:[e*.52,-1.1,t+(t>0?.32:-.32)],seg:7})}m.tube([[0,.25,-1.05],[.1,.35,-1.4],[.05,-.05,-1.6]],.04,`#ffffff`,{radial:5,seg:8}).ball(.1,`#26202c`,{at:[.05,-.12,-1.62],detail:1}),p.add(m.done());let g=t.W.clone().invert(),_=e.r(0,1)<.5?-1:1;e.on(t=>{let n=t.riding?e.tta(t):9,i=0,a=9.2,m=-1.5,h,v=0;if(t.riding){let e=r3(n,3,1.75),r=r3(n,-.75,-1.8);i=ui(26,0,e)*_+30*r*-_,a=ui(24,9.2,e)+40*r*r-1.7*n3(n,.9,.15,-.7),m=ui(-40,-1.5,e)-34*r,v=(1-e)*e*1.6-r*.6,h=r3(n,1.75,1.45)*r3(n,-.85,-.7),n<-.05&&(m-=Math.min(20,-n*Math.abs(t.v)*.55)*(1-r))}else h=1;let y=t.riding&&n<.3&&n>-2?Math.max(0,e.pt(sn(t.rider-m*.5,0,e.track.length),0,0).applyMatrix4(g).y):0;a+=y,r.visible=!t.riding||n>-2.2,r.position.set(i+Math.sin(t.time*1.1)*.3,a+Math.sin(t.time*1.7)*.2,m),r.rotation.set(.05*Math.sin(t.time*1.3),0,.06*Math.sin(t.time*1.9)-v*_),o.rotation.y=Math.sin(t.time*.8)*.5;for(let e=0;e<16;e++)s.setColorAt(e,c.setHSL((e/16+t.time*.25)%1,1,.55).multiplyScalar((e+Math.floor(t.time*9))%4==0?3.4:.9));s.instanceColor.needsUpdate=!0;let b=h*(.9+.1*Math.sin(t.time*31));l.u.uK.value=b,u.visible=d.visible=h>.02,f.u.uAmt.value=h;let x=Math.max(-1.1,-9+a-.7);u.scale.y=Math.max(.1,(a-.75-x)/9),d.position.set(r.position.x,x,r.position.z),d.material.uniforms.uK.value=b;let S=t.riding?u8(n,[[1.6,-3.4],[1.25,-2.4],[.62,1.4],[.42,1.7],[.12,5.2],[-.6,7.2]]):3.2+Math.sin(t.time*1.2)*.6;p.visible=!t.riding||n<1.6&&n>-.7,p.position.set(r.position.x,S+y,m+.6),p.rotation.set(.35*Math.sin(t.time*1.6),t.riding?t.time*2.6:1.1+.4*Math.sin(t.time*.7),.4*Math.sin(t.time*1.3+1));let C=t.riding?ui(1,.45,r3(n,.1,-.6)):1;p.scale.setScalar(C*1.05),e.cue(t,`u`,e.s0,2.6)&&t.fx.sound(`ufo`,{at:e.pt(e.s0,0,8)}),e.cue(t,`b`,e.s0,1.6)&&(t.fx.sound(`laser`,{rate:.6}),t.fx.shake(.3,.3)),t.riding&&n<.25&&n>-.8&&(t.fx.tint(`#6dffb0`,.28,.35),t.fx.shake(.45,.1)),e.cue(t,`i`,e.s0,.12)&&(t.fx.sound(`magic`,{rate:.7}),t.fx.flash(`#9dffc8`,.25,.3),t.fx.burst(e.pt(e.s0,0,.5,-4),{count:50,colors:[`#9dffc8`,`#ffffff`],speed:3,up:9,gravity:-6,size:.08,life:1.1,glow:3})),e.cue(t,`z`,e.s0,-.8)&&t.fx.sound(`whoosh`,{rate:1.7})})},cat:e=>{let t=e.side,n=e.p.color??1,r=n===9?`#ffb3e0`:n===8?`#fbf7ee`:n4(t4(n),`#ffe6c4`,.22),i=n===8?`#c9b8a4`:r4(n4(t4(n),`#5a2f1c`,.35),-.08),a=`#fff8ea`,o=`#ff8fa8`,s=f4(e),c=s.o,l=t*8.2,u=Math.max(s.low(l,-6.2),-5.2),d=(e,t=.34,n=0)=>(r,a,o)=>{r*e%1<t&&Math.sin(a)>n&&o.set(i)};s.stand(l,-6.2,u,4.2);let f=new R;f.position.set(l,u,-6.2),f.rotation.y=-t*.55,c.add(f);let p=new Z;p.raw(Q([{at:[0,0,-.6],w:2.7,h:2.6,hb:2.9},{at:[0,1.4,-.6],w:2.85,h:2.5,hb:3},{at:[0,3.3,-.3],w:2.2,h:1.95,hb:2.2},{at:[0,5,.3],w:1.75,h:1.6},{at:[0,6.2,.8],w:1.4,h:1.3}],{seg:20,sub:5,up:[0,0,1],color:a,belly:r,paint:(e,t,n)=>{Math.sin(t)<.35&&(n.set(r),e*6%1<.36&&Math.sin(t)<.1&&n.set(i))}}),`smooth`);for(let e of[-1,1])p.raw(Q([{at:[e*2.1,.2,-1.6],w:1,h:1.5},{at:[e*2.35,1,-.2],w:1.05,h:1.4},{at:[e*2.2,.7,1.2],w:.95,h:.8},{at:[e*2.1,.42,2.2],w:.7,h:.45}],{seg:14,sub:4,color:r,paint:d(5,.3,.2)}),`smooth`).ball(.85,a,{at:[e*2.1,.45,2.3],s:[1,.62,1.1],detail:3,smooth:!0});p.raw(Q([{at:[+t,4.2,1.2],w:.8,h:.8},{at:[t*1.05,2.2,2.1],w:.68,h:.68},{at:[t*1.05,.7,2.4],w:.66,h:.64}],{seg:14,sub:4,up:[0,0,1],color:r,paint:d(5,.3,-2)}),`smooth`).ball(.85,a,{at:[t*1.05,.45,2.7],s:[1,.62,1.15],detail:3,smooth:!0}),f.add(p.done());let m=new a4(8.5,9,[{w:.62,h:.62},{w:.6,h:.6},{w:.58,h:.58},{w:.55,h:.55},{w:.24,h:.24}],{seg:12,sub:10,color:r,paint:(e,t,n)=>{e>.86?n.set(a):e*9%1<.38&&n.set(i)}});m.up.set(0,0,1),f.add(m.mesh),f.updateMatrix();let h=new L(0,6.2,.9).applyMatrix4(f.matrix),g=new L(-t*1.35,4.4,1.2).applyMatrix4(f.matrix),_=new R;c.add(_);let v=new Z;v.raw(Q([{at:[0,.1,-1.9],w:.9,h:.9},{at:[0,.15,-1.2],w:2,h:1.75},{at:[0,.1,0],w:2.45,h:2.05,hb:1.85},{at:[0,-.05,1],w:2,h:1.6,hb:1.5},{at:[0,-.3,1.65],w:1.15,h:.9,hb:.95},{at:[0,-.4,1.9],w:.4,h:.3}],{seg:24,sub:6,color:r,paint:(e,t,n)=>{let r=Math.sin(t),o=Math.cos(t);e>.72&&r<.3||r<-.62?n.set(a):(r>.8&&Math.abs(Math.sin(o*17))>.62&&e>.25&&e<.72||Math.abs(o)>.86&&Math.abs(r)<.5&&Math.sin(r*15+1)>.35&&e>.3&&e<.62)&&n.set(i)}}),`smooth`);for(let e of[-1,1]){v.ball(.62,a,{at:[e*.42,-.62,1.78],s:[1,.78,.75],detail:3,smooth:!0});for(let t=0;t<3;t++)v.rod([e*.75,-.55-t*.12,1.95],[e*3.1,-.15-t*.42,1.6],.025,`#ffffff`,{r2:.006,seg:4,glow:1})}v.ball(.24,o,{at:[0,-.3,2.18],s:[1.2,.8,.7],detail:2,smooth:!0}).cyl(1.62,1.5,.34,`#e8332a`,{at:[0,-1.75,-.35],rot:[16,0,0],seg:28}).ball(.36,`#ffd45a`,{at:[0,-2.05,1.1],detail:3,smooth:!0}).box(.42,.06,.1,`#7a4a12`,{at:[0,-2.12,1.42]}),_.add(v.done());let y=new R;y.position.set(0,-.85,1.35),_.add(y),y.add(new Z().ball(.46,`#a5304a`,{at:[0,.05,.3],s:[1,.6,.7],detail:2,smooth:!0}).ball(.5,a,{at:[0,-.16,.28],s:[1,.42,.8],detail:2,smooth:!0}).ball(.26,`#ff7a90`,{at:[0,.04,.5],s:[1,.4,1],detail:2,smooth:!0}).done());let b=[-1,1].map(e=>{let t=new R;return t.position.set(e*1.42,1.4,-.2),_.add(t),t.add(new Z().cone(.95,1.75,r,{at:[e*.18,.62,0],rot:[0,45,e*-14],s:[1,1,.62],seg:4}).cone(.62,1.25,o,{at:[e*.17,.52,.24],rot:[0,45,e*-14],s:[1,1,.5],seg:4}).done()),{q:t,s:e}}),x=n===3?`#ffc21a`:`#9be03a`,S=[-1,1].map(e=>{let t=new R;t.position.set(e*.98,.32,1.28),_.add(t),t.add(new Z().sphere(.56,`#fffef2`,{seg:20,smooth:!0}).done({shadow:!1}));let n=$(new pi(.575,24,8,0,I,0,.98).rotateX(Math.PI/2),Y({blend:!0,depthWrite:!0,u:{uP:{value:.4},uC:{value:new O(x)}},pars:`varying vec3 vS;`,vert:`vS=position/.575;`,frag:`float r=length(vS.xy)/.82; col=uC*(1.25-.55*r); col=mix(col,vec3(.12,.05,.02),smoothstep(.86,.97,r)); float pu=length(vec2(vS.x/(.08+.55*uP),vS.y/.62)); col=mix(vec3(.02,.01,.03),col,smoothstep(.94,1.04,pu)); col+=vec3(1.6)*smoothstep(.17,.14,length(vS.xy-vec2(.2,.26)))+vec3(.9)*smoothstep(.09,.07,length(vS.xy+vec2(.22,.2)));`}));t.add(n);let i=new Z().dome(.62,r,{smooth:!0,seg:18}).done({shadow:!1});return _.add(i),i.position.copy(t.position),{q:t,lid:i,u:n.material.uniforms}}),C=new a4(7.5,9,[{w:.95,h:.95},{w:.8,h:.8},{w:.74,h:.74},{w:.78,h:.78}],{seg:14,sub:9,color:r,paint:(e,t,n)=>{e>.82?n.set(a):e*6%1<.34&&Math.sin(t)>-.3&&n.set(i)}});c.add(C.mesh);let w=new R;c.add(w);let T=new Z().ball(1,a,{at:[0,0,.25],s:[1.08,.72,1.05],detail:3,smooth:!0}).ball(.5,o,{at:[0,-.5,.2],s:[1.05,.5,.85],detail:3,smooth:!0});for(let e=0;e<4;e++){let t=(e-1.5)*.52,n=1.12-Math.abs(e-1.5)*.16;T.ball(.4,a,{at:[t,.02,n],detail:3,smooth:!0}).ball(.19,o,{at:[t,-.34,n+.05],s:[1,.6,1.1],detail:2,smooth:!0}).raw(Q([{at:[t,.05,n+.28],w:.08,h:.1},{at:[t,.04,n+.55],w:.05,h:.07},{at:[t,-.18,n+.72],w:.005,h:.005}],{seg:6,color:`#fffdf4`}),`smooth`)}w.add(T.done());let E=new L,D=new L(-t*1.4,1,3.6).applyMatrix4(f.matrix),k=new L,A=new L,j=new L,M=new L,N=new L;e.on(n=>{let r=n.riding?e.tta(n):9,i=l8(n,r),a=n.riding?u8(i,[[2.6,0],[1.4,1],[-.4,1],[-1.6,.3]]):.25+.1*Math.sin(n.time*.8),o=!n.riding;k.copy(h).add(A.set(-t*(.9+1.5*a),1.2-1.6*a+Math.sin(n.time*1.3)*.08,1+.9*a)),_.position.copy(k),_.rotation.set(0,-t*.5,0),p3(_,n.head,.95),_.rotateZ(t*(.22*a+.05*Math.sin(n.time*.9)));let s=Math.max(0,1-Math.abs((n.time+.7)%3.7-.14)*9);for(let e of S)p3(e.q,n.head,.42),e.lid.rotation.x=(-62+74*s)*cx,e.u.uP.value=n.riding?u8(r,[[1.7,.25],[1.2,.95],[.3,.95],[0,.15]]):.42;y.rotation.x=.55*(n.riding?n3(r,1.35,1,.6):n3(n.time%5,3,3.5,4.4)),y.position.y=-.85-y.rotation.x*.3;for(let e of b)e.q.rotation.z=-e.s*.25*(n.riding?n3(r,1,.5,0):Math.max(0,Math.sin(n.time*2.3+e.s)-.8)*3);if(m.pts.forEach((e,r)=>{let i=r/8,a=Math.sin(n.time*1.6-i*3);e.set(t*(1.6+2.4*i)+a*.9*i,.7+5.2*i*i+.3*Math.sin(n.time*1.6-i*3+1)*i,-3.2-2.4*Math.sin(i*2.4)+1.2*i)}),m.pose(),o)E.set(-t*2.1,4.9+.55*Math.sin(n.time*2.2),4.4).applyMatrix4(f.matrix);else{let e=u8(i,[[1.6,0],[1.05,1],[.86,1],[.68,0]]),r=u8(i,[[.86,0],[.7,1],[.44,1],[.12,0]]),a=u8(i,[[.44,0],[.13,1],[-.2,1],[-1,0]]);E.copy(D).lerp(N.set(t*2.2,5.2+.3*Math.sin(n.time*19)*e,-.5),Math.max(e,a*.96)).lerp(N.set(t*.15,.62,-1.2),r)}A.copy(g).add(N.set(-t*.6,-.5,1.4)),j.copy(E).add(N.set(t*1.7,1.5,-1)),C.bezier(g,A,j,E).pose(),M.copy(E).sub(j).normalize(),o||(M.y*=.35),w.position.copy(E),u4(w,E,N.copy(E).add(M)),o&&w.rotateX(-1.15+.3*Math.sin(n.time*2.2)),e.cue(n,`m`,e.s0,1.45)&&n.fx.sound(`meow`,{at:e.pt(e.s0,t*5,3),rate:.7}),e.cue(n,`w`,e.s0,.88)&&n.fx.sound(`whoosh`,{rate:.8}),e.cue(n,`h`,e.s0,.7)&&(n.fx.sound(`hammer`,{rate:1.1}),n.fx.shake(1,.4),n.fx.burst(e.pt(e.s0,0,.3,-1.2),{count:40,colors:[`#ffffff`,`#ffe6c4`],speed:6,up:2,size:.12,life:.7})),e.cue(n,`a`,e.s0,.14)&&(n.fx.sound(`whoosh`,{rate:1.2}),n.fx.shake(.3,.2))})}},fx={...u6,...p6,...fb,...i8,...s8,...p8,..._8,...sx,...dx},px=new Set([...Object.keys(_8),...Object.keys(dx),`waterfall`,`fireworks`,`lightning`,`worldgate`,`chopper`,`meteor`,`explosion`,`press`,`hammer`]),mx=()=>{},hx={shake:mx,flash:mx,drops:mx,tint:mx,sound:mx,darkness:mx,fog:mx,reverb:mx,burst:mx,collect:mx},gx=420,_x=[420,640,900],e5=60,t5=[45e4,11e5,24e5],n5=class{ctx;book;keep;object=new R;g=null;pts=[];see;ok=!0;soon=0;constructor(e,t,n){this.ctx=e,this.book=t,this.keep=n;let r=e.c.track,i=e.s0,a=Math.max(i,e.s1),o=Math.max(0,Math.ceil((a-i)/60));this.see=_x[e.quality]*(px.has(e.item.type)?1.8:1);for(let e=0;e<=o;e++){let t=Math.min(r.n-1,Math.round((o?i+(a-i)*e/o:i)/r.ds));this.pts.push(new L(r.x[t],r.y[t],r.z[t]))}n&&this.build(e.s0-1e4)}build(e){let t=this.g=new _2(this.ctx),n=this.ctx.item.type;try{fx[n]?.(t)}catch(e){console.warn(`gimmick`,n,e)}let r=new te,i=t.pt((t.s0+t.s1)/2,0,0);r.position.copy(i);let a={time:1.3,dt:0,riding:!1,s:e,rider:e,v:0,lean:0,handsUp:!1,camera:r,head:i,fx:hx};if(this.object.add(t.object),t.object.updateMatrixWorld(!0),t.update(a),t.reset(),!this.book.tris.has(n)){let e=0;t.object.traverse(t=>{let n=t.geometry;n&&(e+=((n.index??n.attributes.position)?.count??0)/3*(t.isInstancedMesh?t.count:1))}),this.book.tris.set(n,e)}}rank(e){let{s0:t,s1:n}=this.ctx,r=t>e.rider?t-e.rider:e.rider>n?(e.rider-n)*3:0;this.soon=Math.min(r*.6,this.far(e.camera.position))}get cost(){return this.book.tris.get(this.ctx.item.type)??0}get room(){return t5[this.ctx.quality]}drop(){let e=this.g.object;e.removeFromParent(),om(e),this.g=null}far(e){let t=1/0;for(let n of this.pts)t=Math.min(t,e.distanceToSquared(n));return Math.sqrt(t)}tend(e,t=this.far(e.camera.position)){let{ctx:n,book:r}=this,i=e.rider>n.s0-200&&e.rider<Math.max(n.s0,n.s1)+60,a=t<this.see&&this.ok||i,o=this.g;if(!o){if(!a||r.built===r.frame&&t>160&&!i)return;r.built=r.frame,this.build(e.rider),o=this.g}a!==(o.object.parent!==null)&&(a?this.object.add(o.object):(t>this.see+30||!this.ok)&&o.object.removeFromParent()),!a&&!this.keep&&(t>this.see+300||!this.ok)&&this.drop()}update(e){iy.value=e.time,this.book.tend(e);let t=this.far(e.camera.position),{s0:n,s1:r}=this.ctx;this.tend(e,t);let i=this.g;i&&(t<gx||e.rider>n-200&&e.rider<r+200?i.update(e):i.prev=e.rider)}reset(){this.g?.reset()}dispose(){this.g&&!this.g.object.parent&&this.drop()}},r5=class{types=new Set;slots=[];tris=new Map;order=[];at=NaN;frame=0;built=-1;time=NaN;i=0;tend(e){if(e.time!==this.time){this.time=e.time,this.frame++,this.slots.length>e5&&this.choose(e);for(let t=Math.min(16,this.slots.length);t>0;t--)this.i=(this.i+1)%this.slots.length,this.slots[this.i].tend(e)}}choose(e){if(Math.abs(e.rider-this.at)<15&&this.order.length===this.slots.length)return;this.at=e.rider,this.order.length!==this.slots.length&&(this.order=this.slots.slice());for(let t of this.order)t.rank(e);this.order.sort((e,t)=>e.soon-t.soon);let t=0;for(let e of this.order)t+=e.cost,e.ok=t<=e.room*(e.ok?1.2:1)}},i5=new WeakMap;function a5(e){let t=i5.get(e.c);t&&e.item!==e.c.course.items[0]||i5.set(e.c,t=new r5);let n=!t.types.has(e.item.type);t.types.add(e.item.type);let r=new n5(e,t,n||e.c.course.items.length<=e5);return t.slots.push(r),r}export{_v as a,gp as c,lo as d,_i as f,ry as i,om as l,ty as n,fh as o,pp as p,ny as r,im as s,a5 as t,mp as u};