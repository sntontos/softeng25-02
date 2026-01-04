(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/front-end/src/components/ChargerDetails.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChargerDetails",
    ()=>ChargerDetails
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function ChargerDetails(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(52);
    if ($[0] !== "107695df36d1f8cbadf31f242e18effcc0776af14b4d7edaa1d4d8073e83054c") {
        for(let $i = 0; $i < 52; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "107695df36d1f8cbadf31f242e18effcc0776af14b4d7edaa1d4d8073e83054c";
    }
    const { charger, onClose, onReserve, isReserved } = t0;
    const [timeRemaining, setTimeRemaining] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(charger.timeRemaining || 0);
    let t1;
    let t2;
    if ($[1] !== charger.status || $[2] !== timeRemaining) {
        t1 = ({
            "ChargerDetails[useEffect()]": ()=>{
                if (charger.status === "in_use" && timeRemaining > 0) {
                    const interval = setInterval({
                        "ChargerDetails[useEffect() > setInterval()]": ()=>{
                            setTimeRemaining(_ChargerDetailsUseEffectSetIntervalSetTimeRemaining);
                        }
                    }["ChargerDetails[useEffect() > setInterval()]"], 1000);
                    return ()=>clearInterval(interval);
                }
            }
        })["ChargerDetails[useEffect()]"];
        t2 = [
            charger.status,
            timeRemaining
        ];
        $[1] = charger.status;
        $[2] = timeRemaining;
        $[3] = t1;
        $[4] = t2;
    } else {
        t1 = $[3];
        t2 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    const formatTime = _ChargerDetailsFormatTime;
    let t3;
    if ($[5] !== charger.status) {
        t3 = ({
            "ChargerDetails[getStatusColor]": ()=>{
                switch(charger.status){
                    case "available":
                        {
                            return "text-blue-600 bg-blue-50";
                        }
                    case "in_use":
                        {
                            return "text-orange-600 bg-orange-50";
                        }
                    case "outage":
                        {
                            return "text-red-600 bg-red-50";
                        }
                }
            }
        })["ChargerDetails[getStatusColor]"];
        $[5] = charger.status;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const getStatusColor = t3;
    let t4;
    if ($[7] !== charger.status) {
        t4 = ({
            "ChargerDetails[getStatusIcon]": ()=>{
                switch(charger.status){
                    case "available":
                        {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                                lineNumber: 85,
                                columnNumber: 22
                            }, this);
                        }
                    case "in_use":
                        {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                                lineNumber: 89,
                                columnNumber: 22
                            }, this);
                        }
                    case "outage":
                        {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                                lineNumber: 93,
                                columnNumber: 22
                            }, this);
                        }
                }
            }
        })["ChargerDetails[getStatusIcon]"];
        $[7] = charger.status;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const getStatusIcon = t4;
    let t5;
    if ($[9] !== charger.status) {
        t5 = ({
            "ChargerDetails[getStatusText]": ()=>{
                switch(charger.status){
                    case "available":
                        {
                            return "Available";
                        }
                    case "in_use":
                        {
                            return "In Use";
                        }
                    case "outage":
                        {
                            return "Out of Service";
                        }
                }
            }
        })["ChargerDetails[getStatusText]"];
        $[9] = charger.status;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    const getStatusText = t5;
    let t6;
    if ($[11] !== charger.name) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl",
            children: charger.name
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 132,
            columnNumber: 10
        }, this);
        $[11] = charger.name;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 140,
            columnNumber: 10
        }, this);
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== onClose) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClose,
            className: "p-2 hover:bg-gray-100 rounded-full transition-colors",
            "aria-label": "Close",
            children: t7
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 147,
            columnNumber: 10
        }, this);
        $[14] = onClose;
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] !== t6 || $[17] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex justify-between items-start mb-4",
            children: [
                t6,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 155,
            columnNumber: 10
        }, this);
        $[16] = t6;
        $[17] = t8;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] !== charger || $[20] !== getStatusColor || $[21] !== getStatusIcon || $[22] !== getStatusText || $[23] !== isReserved || $[24] !== onReserve || $[25] !== timeRemaining) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChargerContent, {
            charger: charger,
            timeRemaining: timeRemaining,
            formatTime: formatTime,
            getStatusColor: getStatusColor,
            getStatusIcon: getStatusIcon,
            getStatusText: getStatusText,
            onReserve: onReserve,
            isReserved: isReserved
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 164,
            columnNumber: 11
        }, this);
        $[19] = charger;
        $[20] = getStatusColor;
        $[21] = getStatusIcon;
        $[22] = getStatusText;
        $[23] = isReserved;
        $[24] = onReserve;
        $[25] = timeRemaining;
        $[26] = t10;
    } else {
        t10 = $[26];
    }
    let t11;
    if ($[27] !== t10 || $[28] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "md:hidden absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-[1000] max-h-[70vh] overflow-y-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6",
                children: [
                    t9,
                    t10
                ]
            }, void 0, true, {
                fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                lineNumber: 178,
                columnNumber: 143
            }, this)
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[27] = t10;
        $[28] = t9;
        $[29] = t11;
    } else {
        t11 = $[29];
    }
    let t12;
    if ($[30] !== charger.name) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl",
            children: charger.name
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 187,
            columnNumber: 11
        }, this);
        $[30] = charger.name;
        $[31] = t12;
    } else {
        t12 = $[31];
    }
    let t13;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 195,
            columnNumber: 11
        }, this);
        $[32] = t13;
    } else {
        t13 = $[32];
    }
    let t14;
    if ($[33] !== onClose) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClose,
            className: "p-2 hover:bg-gray-100 rounded-full transition-colors",
            "aria-label": "Close",
            children: t13
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 202,
            columnNumber: 11
        }, this);
        $[33] = onClose;
        $[34] = t14;
    } else {
        t14 = $[34];
    }
    let t15;
    if ($[35] !== t12 || $[36] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex justify-between items-start mb-4",
            children: [
                t12,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[35] = t12;
        $[36] = t14;
        $[37] = t15;
    } else {
        t15 = $[37];
    }
    let t16;
    if ($[38] !== charger || $[39] !== getStatusColor || $[40] !== getStatusIcon || $[41] !== getStatusText || $[42] !== isReserved || $[43] !== onReserve || $[44] !== timeRemaining) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChargerContent, {
            charger: charger,
            timeRemaining: timeRemaining,
            formatTime: formatTime,
            getStatusColor: getStatusColor,
            getStatusIcon: getStatusIcon,
            getStatusText: getStatusText,
            onReserve: onReserve,
            isReserved: isReserved
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 219,
            columnNumber: 11
        }, this);
        $[38] = charger;
        $[39] = getStatusColor;
        $[40] = getStatusIcon;
        $[41] = getStatusText;
        $[42] = isReserved;
        $[43] = onReserve;
        $[44] = timeRemaining;
        $[45] = t16;
    } else {
        t16 = $[45];
    }
    let t17;
    if ($[46] !== t15 || $[47] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hidden md:block absolute top-4 left-4 bg-white rounded-lg shadow-2xl z-[1000] w-96 max-h-[calc(100vh-2rem)] overflow-y-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6",
                children: [
                    t15,
                    t16
                ]
            }, void 0, true, {
                fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                lineNumber: 233,
                columnNumber: 152
            }, this)
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 233,
            columnNumber: 11
        }, this);
        $[46] = t15;
        $[47] = t16;
        $[48] = t17;
    } else {
        t17 = $[48];
    }
    let t18;
    if ($[49] !== t11 || $[50] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t11,
                t17
            ]
        }, void 0, true);
        $[49] = t11;
        $[50] = t17;
        $[51] = t18;
    } else {
        t18 = $[51];
    }
    return t18;
}
_s(ChargerDetails, "TjOBrc03aAFvZDk01aKlCI48MTE=");
_c = ChargerDetails;
function _ChargerDetailsFormatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}
function _ChargerDetailsUseEffectSetIntervalSetTimeRemaining(prev) {
    return Math.max(0, prev - 1);
}
function ChargerContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(48);
    if ($[0] !== "107695df36d1f8cbadf31f242e18effcc0776af14b4d7edaa1d4d8073e83054c") {
        for(let $i = 0; $i < 48; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "107695df36d1f8cbadf31f242e18effcc0776af14b4d7edaa1d4d8073e83054c";
    }
    const { charger, timeRemaining, formatTime, getStatusColor, getStatusIcon, getStatusText, onReserve, isReserved } = t0;
    let t1;
    if ($[1] !== getStatusColor) {
        t1 = getStatusColor();
        $[1] = getStatusColor;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const t2 = `inline-flex items-center gap-2 px-3 py-2 rounded-full ${t1}`;
    let t3;
    if ($[3] !== getStatusIcon) {
        t3 = getStatusIcon();
        $[3] = getStatusIcon;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== getStatusText) {
        t4 = getStatusText();
        $[5] = getStatusText;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: t4
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 314,
            columnNumber: 10
        }, this);
        $[7] = t4;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== t2 || $[10] !== t3 || $[11] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: [
                t3,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 322,
            columnNumber: 10
        }, this);
        $[9] = t2;
        $[10] = t3;
        $[11] = t5;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
            className: "w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 332,
            columnNumber: 10
        }, this);
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== charger.address) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-3",
            children: [
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-700",
                    children: charger.address
                }, void 0, false, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 339,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 339,
            columnNumber: 10
        }, this);
        $[14] = charger.address;
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
            className: "w-5 h-5 text-gray-400 flex-shrink-0"
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 347,
            columnNumber: 10
        }, this);
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== charger.power) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-900",
            children: charger.power
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 354,
            columnNumber: 11
        }, this);
        $[17] = charger.power;
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== charger.type) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-500",
            children: charger.type
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 362,
            columnNumber: 11
        }, this);
        $[19] = charger.type;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== t10 || $[22] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3",
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        t10,
                        t11
                    ]
                }, void 0, true, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 370,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 370,
            columnNumber: 11
        }, this);
        $[21] = t10;
        $[22] = t11;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] !== charger.status || $[25] !== formatTime || $[26] !== timeRemaining) {
        t13 = charger.status === "in_use" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-orange-50 border border-orange-200 rounded-lg p-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 mb-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                            className: "w-5 h-5 text-orange-600"
                        }, void 0, false, {
                            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                            lineNumber: 379,
                            columnNumber: 158
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-orange-900",
                            children: "Estimated Time Remaining"
                        }, void 0, false, {
                            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                            lineNumber: 379,
                            columnNumber: 203
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 379,
                    columnNumber: 112
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-3xl text-orange-600 tabular-nums",
                    children: formatTime(timeRemaining)
                }, void 0, false, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 379,
                    columnNumber: 274
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 379,
            columnNumber: 42
        }, this);
        $[24] = charger.status;
        $[25] = formatTime;
        $[26] = timeRemaining;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== charger.status) {
        t14 = charger.status === "outage" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-red-50 border border-red-200 rounded-lg p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                        className: "w-5 h-5 text-red-600"
                    }, void 0, false, {
                        fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                        lineNumber: 389,
                        columnNumber: 147
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-red-900",
                        children: "This charger is currently out of service"
                    }, void 0, false, {
                        fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                        lineNumber: 389,
                        columnNumber: 195
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                lineNumber: 389,
                columnNumber: 106
            }, this)
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 389,
            columnNumber: 42
        }, this);
        $[28] = charger.status;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== charger.id || $[31] !== charger.lat || $[32] !== charger.lng || $[33] !== charger.status || $[34] !== isReserved || $[35] !== onReserve) {
        t15 = charger.status === "available" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ChargerContent[<button>.onClick]": ()=>onReserve(charger.id)
                    }["ChargerContent[<button>.onClick]"],
                    disabled: isReserved,
                    className: `w-full py-3 rounded-lg transition-colors ${isReserved ? "bg-green-500 text-white cursor-default" : "bg-blue-600 text-white hover:bg-blue-700"}`,
                    children: isReserved ? "Reserved!" : "Reserve Charger"
                }, void 0, false, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 397,
                    columnNumber: 72
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ChargerContent[<button>.onClick]": ()=>{
                            const url = `https://www.google.com/maps/dir/?api=1&destination=${charger.lat},${charger.lng}`;
                            window.open(url, "_blank");
                        }
                    }["ChargerContent[<button>.onClick]"],
                    className: "w-full py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                            className: "w-4 h-4"
                        }, void 0, false, {
                            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                            lineNumber: 404,
                            columnNumber: 192
                        }, this),
                        "Navigate"
                    ]
                }, void 0, true, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 399,
                    columnNumber: 280
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 397,
            columnNumber: 45
        }, this);
        $[30] = charger.id;
        $[31] = charger.lat;
        $[32] = charger.lng;
        $[33] = charger.status;
        $[34] = isReserved;
        $[35] = onReserve;
        $[36] = t15;
    } else {
        t15 = $[36];
    }
    let t16;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-500",
            children: "Pricing"
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 417,
            columnNumber: 11
        }, this);
        $[37] = t16;
    } else {
        t16 = $[37];
    }
    let t17;
    if ($[38] !== charger.pricePerKwh) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-4 border-t border-gray-200",
            children: [
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-900",
                    children: [
                        "$",
                        charger.pricePerKwh,
                        "/kWh"
                    ]
                }, void 0, true, {
                    fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
                    lineNumber: 424,
                    columnNumber: 63
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 424,
            columnNumber: 11
        }, this);
        $[38] = charger.pricePerKwh;
        $[39] = t17;
    } else {
        t17 = $[39];
    }
    let t18;
    if ($[40] !== t12 || $[41] !== t13 || $[42] !== t14 || $[43] !== t15 || $[44] !== t17 || $[45] !== t6 || $[46] !== t8) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                t6,
                t8,
                t12,
                t13,
                t14,
                t15,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/ChargerDetails.tsx",
            lineNumber: 432,
            columnNumber: 11
        }, this);
        $[40] = t12;
        $[41] = t13;
        $[42] = t14;
        $[43] = t15;
        $[44] = t17;
        $[45] = t6;
        $[46] = t8;
        $[47] = t18;
    } else {
        t18 = $[47];
    }
    return t18;
}
_c1 = ChargerContent;
var _c, _c1;
__turbopack_context__.k.register(_c, "ChargerDetails");
__turbopack_context__.k.register(_c1, "ChargerContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/front-end/src/utils/api.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchChargerById",
    ()=>fetchChargerById,
    "fetchChargers",
    ()=>fetchChargers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
async function fetchChargers() {
    const baseUrl = ("TURBOPACK compile-time value", "http://localhost:3000/api/v1");
    const res = await fetch(`${baseUrl}/points`);
    if (!res.ok) throw new Error(`API Error: ${res.status}`);
    return res.json();
}
async function fetchChargerById(id) {
    const baseUrl = ("TURBOPACK compile-time value", "http://localhost:3000/api/v1");
    const res = await fetch(`${baseUrl}/points/${id}`);
    if (!res.ok) throw new Error(`API Error: ${res.status}`);
    return res.json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/front-end/src/hooks/useFetchChargers.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFetchChargers",
    ()=>useFetchChargers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$utils$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/src/utils/api.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function useFetchChargers() {
    _s();
    const [chargers, setChargers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useFetchChargers.useEffect": ()=>{
            async function load() {
                try {
                    setLoading(true);
                    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$utils$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchChargers"])();
                    setChargers(data.points);
                } catch (err) {
                    setError(err.message);
                } finally{
                    setLoading(false);
                }
            }
            load();
        }
    }["useFetchChargers.useEffect"], []);
    return {
        chargers,
        loading,
        error
    };
}
_s(useFetchChargers, "3iKlaD9weazDJXutV9AvE5rqZ7Q=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/front-end/src/components/MapView.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MapView",
    ()=>MapView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$pigeon$2d$maps$2f$lib$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/pigeon-maps/lib/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$components$2f$ChargerDetails$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/src/components/ChargerDetails.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$hooks$2f$useFetchChargers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/src/hooks/useFetchChargers.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function grayscaleProvider(x, y, z) {
    return `https://tiles.stadiamaps.com/tiles/alidade_smooth/${z}/${x}/${y}.png`;
}
function MapView() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "c37af035bf96121f9f7f4c4fb4aa336f6025423d58ade38b909d663e8a44add5") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c37af035bf96121f9f7f4c4fb4aa336f6025423d58ade38b909d663e8a44add5";
    }
    const { chargers, loading, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$hooks$2f$useFetchChargers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFetchChargers"])();
    const [selectedCharger, setSelectedCharger] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = new Set();
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [reservedChargers, setReservedChargers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "MapView[handleReserve]": (chargerId)=>{
                setReservedChargers({
                    "MapView[handleReserve > setReservedChargers()]": (prev)=>new Set(prev).add(chargerId)
                }["MapView[handleReserve > setReservedChargers()]"]);
                setTimeout({
                    "MapView[handleReserve > setTimeout()]": ()=>setSelectedCharger(null)
                }["MapView[handleReserve > setTimeout()]"], 500);
            }
        })["MapView[handleReserve]"];
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const handleReserve = t1;
    const getMarkerColor = _MapViewGetMarkerColor;
    if (loading) {
        let t2;
        if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-center items-center h-full",
                children: "Loading chargers..."
            }, void 0, false, {
                fileName: "[project]/front-end/src/components/MapView.tsx",
                lineNumber: 55,
                columnNumber: 12
            }, this);
            $[3] = t2;
        } else {
            t2 = $[3];
        }
        return t2;
    }
    if (error) {
        let t2;
        if ($[4] !== error) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-center items-center text-red-600 h-full",
                children: error
            }, void 0, false, {
                fileName: "[project]/front-end/src/components/MapView.tsx",
                lineNumber: 65,
                columnNumber: 12
            }, this);
            $[4] = error;
            $[5] = t2;
        } else {
            t2 = $[5];
        }
        return t2;
    }
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            37.7749,
            -122.4194
        ];
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] !== chargers) {
        let t4;
        if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
            t4 = ({
                "MapView[chargers.map()]": (charger)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$pigeon$2d$maps$2f$lib$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Marker"], {
                        anchor: [
                            charger.lat,
                            charger.lng
                        ],
                        color: getMarkerColor(charger.status),
                        onClick: {
                            "MapView[chargers.map() > <Marker>.onClick]": ()=>setSelectedCharger(charger)
                        }["MapView[chargers.map() > <Marker>.onClick]"]
                    }, charger.id, false, {
                        fileName: "[project]/front-end/src/components/MapView.tsx",
                        lineNumber: 85,
                        columnNumber: 47
                    }, this)
            })["MapView[chargers.map()]"];
            $[9] = t4;
        } else {
            t4 = $[9];
        }
        t3 = chargers.map(t4);
        $[7] = chargers;
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    let t4;
    if ($[10] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$pigeon$2d$maps$2f$lib$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Map"], {
            defaultCenter: t2,
            defaultZoom: 13,
            height: 600,
            provider: grayscaleProvider,
            attribution: false,
            children: t3
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/MapView.tsx",
            lineNumber: 101,
            columnNumber: 10
        }, this);
        $[10] = t3;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    let t5;
    if ($[12] !== reservedChargers || $[13] !== selectedCharger) {
        t5 = selectedCharger && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$components$2f$ChargerDetails$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChargerDetails"], {
            charger: selectedCharger,
            onClose: {
                "MapView[<ChargerDetails>.onClose]": ()=>setSelectedCharger(null)
            }["MapView[<ChargerDetails>.onClose]"],
            onReserve: handleReserve,
            isReserved: reservedChargers.has(selectedCharger.id)
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/MapView.tsx",
            lineNumber: 109,
            columnNumber: 29
        }, this);
        $[12] = reservedChargers;
        $[13] = selectedCharger;
        $[14] = t5;
    } else {
        t5 = $[14];
    }
    let t6;
    if ($[15] !== t4 || $[16] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-full",
            children: [
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/MapView.tsx",
            lineNumber: 120,
            columnNumber: 10
        }, this);
        $[15] = t4;
        $[16] = t5;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    return t6;
}
_s(MapView, "34HuE61Ii5fMV1m9ruv5BvemhHo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$hooks$2f$useFetchChargers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFetchChargers"]
    ];
});
_c = MapView;
function _MapViewGetMarkerColor(status) {
    switch(status){
        case "available":
            {
                return "#3B82F6";
            }
        case "in_use":
            {
                return "#F97316";
            }
        case "outage":
            {
                return "#EF4444";
            }
        default:
            {
                return "#9CA3AF";
            }
    }
}
var _c;
__turbopack_context__.k.register(_c, "MapView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/front-end/src/components/MainScreen.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MainScreen",
    ()=>MainScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$components$2f$MapView$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/src/components/MapView.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function MainScreen() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "1ecb89c10a2ad2894d163d264b421f7e9800333990ff8ff37e1d49525af46f4a") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1ecb89c10a2ad2894d163d264b421f7e9800333990ff8ff37e1d49525af46f4a";
    }
    const handleMenu = _MainScreenHandleMenu;
    const handleProfile = _MainScreenHandleProfile;
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$components$2f$MapView$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MapView"], {}, void 0, false, {
            fileName: "[project]/front-end/src/components/MainScreen.tsx",
            lineNumber: 18,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleMenu,
            className: "absolute top-4 left-4 z-[1000] bg-white rounded-full p-3 shadow-md hover:bg-gray-100 transition",
            "aria-label": "Menu",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                className: "w-6 h-6 text-gray-800"
            }, void 0, false, {
                fileName: "[project]/front-end/src/components/MainScreen.tsx",
                lineNumber: 25,
                columnNumber: 165
            }, this)
        }, void 0, false, {
            fileName: "[project]/front-end/src/components/MainScreen.tsx",
            lineNumber: 25,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-screen h-screen overflow-hidden",
            children: [
                t0,
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleProfile,
                    className: "absolute top-4 right-4 z-[1000] bg-white rounded-full p-3 shadow-md hover:bg-gray-100 transition",
                    "aria-label": "Profile",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                        className: "w-6 h-6 text-gray-800"
                    }, void 0, false, {
                        fileName: "[project]/front-end/src/components/MainScreen.tsx",
                        lineNumber: 32,
                        columnNumber: 240
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/front-end/src/components/MainScreen.tsx",
                    lineNumber: 32,
                    columnNumber: 78
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/front-end/src/components/MainScreen.tsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c = MainScreen;
function _MainScreenHandleProfile() {
    return console.log("Go to profile page");
}
function _MainScreenHandleMenu() {
    return console.log("Open menu");
}
var _c;
__turbopack_context__.k.register(_c, "MainScreen");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/front-end/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$components$2f$MainScreen$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/src/components/MainScreen.tsx [app-client] (ecmascript)");
"use client";
;
;
;
function HomePage() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "716caee6cefe2aab1a5e3573394457752d3a67acf14cc548d7f34c7471e9f1cb") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "716caee6cefe2aab1a5e3573394457752d3a67acf14cc548d7f34c7471e9f1cb";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$src$2f$components$2f$MainScreen$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MainScreen"], {}, void 0, false, {
            fileName: "[project]/front-end/src/app/page.tsx",
            lineNumber: 15,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/front-end/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/front-end/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/front-end/node_modules/next/dist/compiled/react/cjs/react-compiler-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-compiler-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    var ReactSharedInternals = __turbopack_context__.r("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)").__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    exports.c = function(size) {
        var dispatcher = ReactSharedInternals.H;
        null === dispatcher && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
        return dispatcher.useMemoCache(size);
    };
}();
}),
"[project]/front-end/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ 'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/front-end/node_modules/next/dist/compiled/react/cjs/react-compiler-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasA11yProp",
    ()=>hasA11yProp,
    "mergeClasses",
    ()=>mergeClasses,
    "toCamelCase",
    ()=>toCamelCase,
    "toKebabCase",
    ()=>toKebabCase,
    "toPascalCase",
    ()=>toPascalCase
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string)=>string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2)=>p2 ? p2.toUpperCase() : p1.toLowerCase());
const toPascalCase = (string)=>{
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes)=>classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
const hasA11yProp = (props)=>{
    for(const prop in props){
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
            return true;
        }
    }
};
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
 //# sourceMappingURL=defaultAttributes.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...!children && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasA11yProp"])(rest) && {
            "aria-hidden": "true"
        },
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]));
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toKebabCase"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName))}`, `lucide-${iconName}`, className),
            ...props
        }));
    Component.displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName);
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Menu
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M4 5h16",
            key: "1tepv9"
        }
    ],
    [
        "path",
        {
            d: "M4 12h16",
            key: "1lakjw"
        }
    ],
    [
        "path",
        {
            d: "M4 19h16",
            key: "1djgab"
        }
    ]
];
const Menu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("menu", __iconNode);
;
 //# sourceMappingURL=menu.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Menu",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>User
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
            key: "975kel"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "7",
            r: "4",
            key: "17ys0d"
        }
    ]
];
const User = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("user", __iconNode);
;
 //# sourceMappingURL=user.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "User",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/pigeon-maps/lib/index.esm.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Draggable",
    ()=>Draggable,
    "GeoJson",
    ()=>GeoJson,
    "GeoJsonFeature",
    ()=>GeoJsonFeature,
    "GeoJsonLoader",
    ()=>GeoJsonLoader,
    "Map",
    ()=>Map,
    "Marker",
    ()=>Marker,
    "Overlay",
    ()=>Overlay,
    "ZoomControl",
    ()=>ZoomControl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        enumerableOnly && (symbols = symbols.filter(function(sym) {
            return Object.getOwnPropertyDescriptor(object, sym).enumerable;
        })), keys.push.apply(keys, symbols);
    }
    return keys;
}
function _objectSpread2(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = null != arguments[i] ? arguments[i] : {};
        i % 2 ? ownKeys(Object(source), !0).forEach(function(key) {
            _defineProperty(target, key, source[key]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _defineProperty(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _inheritsLoose(subClass, superClass) {
    subClass.prototype = Object.create(superClass.prototype);
    subClass.prototype.constructor = subClass;
    _setPrototypeOf(subClass, superClass);
}
function _setPrototypeOf(o, p) {
    _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _setPrototypeOf(o, p);
}
function _assertThisInitialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function debounce(func, wait) {
    var timeout;
    return function() {
        for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
            args[_key] = arguments[_key];
        }
        var context = this;
        clearTimeout(timeout);
        timeout = setTimeout(function() {
            return func.apply(context, args);
        }, wait);
    };
}
function parentHasClass(element, className) {
    while(element){
        if (element.classList && element.classList.contains(className)) {
            return true;
        }
        element = element.parentElement;
    }
    return false;
}
function parentPosition(element) {
    var rect = element.getBoundingClientRect();
    return {
        x: rect.left,
        y: rect.top
    };
}
function osm(x, y, z) {
    return "https://tile.openstreetmap.org/" + z + "/" + x + "/" + y + ".png";
}
var ANIMATION_TIME = 300;
var DIAGONAL_THROW_TIME = 1500;
var SCROLL_PIXELS_FOR_ZOOM_LEVEL = 150;
var MIN_DRAG_FOR_THROW = 40;
var CLICK_TOLERANCE = 2;
var DOUBLE_CLICK_DELAY = 300;
var DEBOUNCE_DELAY = 60;
var PINCH_RELEASE_THROW_DELAY = 300;
var WARNING_DISPLAY_TIMEOUT = 300;
var NOOP = function NOOP() {
    return true;
};
var lng2tile = function lng2tile(lon, zoom) {
    return (lon + 180) / 360 * Math.pow(2, zoom);
};
var lat2tile = function lat2tile(lat, zoom) {
    return (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom);
};
function tile2lng(x, z) {
    return x / Math.pow(2, z) * 360 - 180;
}
function tile2lat(y, z) {
    var n = Math.PI - 2 * Math.PI * y / Math.pow(2, z);
    return 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}
function getMousePixel(dom, event) {
    var parent = parentPosition(dom);
    return [
        event.clientX - parent.x,
        event.clientY - parent.y
    ];
}
function easeOutQuad(t) {
    return t * (2 - t);
}
var absoluteMinMax = [
    tile2lat(Math.pow(2, 10), 10),
    tile2lat(0, 10),
    tile2lng(0, 10),
    tile2lng(Math.pow(2, 10), 10)
];
var hasWindow = typeof window !== 'undefined';
var performanceNow = hasWindow && window.performance && window.performance.now ? function() {
    return window.performance.now();
} : function() {
    var timeStart = new Date().getTime();
    return function() {
        return new Date().getTime() - timeStart;
    };
}();
var requestAnimationFrame = function requestAnimationFrame(callback) {
    if (hasWindow) {
        return (window.requestAnimationFrame || window.setTimeout)(callback);
    } else {
        callback(new Date().getTime());
        return null;
    }
};
var cancelAnimationFrame = function cancelAnimationFrame(animFrame) {
    return hasWindow && animFrame ? (window.cancelAnimationFrame || window.clearTimeout)(animFrame) : false;
};
function srcSet(dprs, url, x, y, z) {
    if (!dprs || dprs.length === 0) {
        return '';
    }
    return dprs.map(function(dpr) {
        return url(x, y, z, dpr) + (dpr === 1 ? '' : " " + dpr + "x");
    }).join(', ');
}
var ImgTile = function ImgTile(_ref) {
    var tile = _ref.tile, tileLoaded = _ref.tileLoaded;
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("img", {
        src: tile.url,
        srcSet: tile.srcSet,
        width: tile.width,
        height: tile.height,
        loading: 'lazy',
        onLoad: tileLoaded,
        alt: '',
        style: {
            position: 'absolute',
            left: tile.left,
            top: tile.top,
            willChange: 'transform',
            transformOrigin: 'top left',
            opacity: 1
        }
    });
};
var Map = /*#__PURE__*/ function(_Component) {
    _inheritsLoose(Map, _Component);
    function Map(props) {
        var _ref2, _props$defaultZoom, _ref3, _props$defaultCenter, _ref4, _props$width, _ref5, _props$height;
        var _this;
        _this = _Component.call(this, props) || this;
        _defineProperty(_assertThisInitialized(_this), "_containerRef", void 0);
        _defineProperty(_assertThisInitialized(_this), "_mousePosition", void 0);
        _defineProperty(_assertThisInitialized(_this), "_loadTracker", void 0);
        _defineProperty(_assertThisInitialized(_this), "_dragStart", null);
        _defineProperty(_assertThisInitialized(_this), "_mouseDown", false);
        _defineProperty(_assertThisInitialized(_this), "_moveEvents", []);
        _defineProperty(_assertThisInitialized(_this), "_lastClick", null);
        _defineProperty(_assertThisInitialized(_this), "_lastTap", null);
        _defineProperty(_assertThisInitialized(_this), "_lastWheel", null);
        _defineProperty(_assertThisInitialized(_this), "_touchStartPixel", null);
        _defineProperty(_assertThisInitialized(_this), "_touchStartMidPoint", null);
        _defineProperty(_assertThisInitialized(_this), "_touchStartDistance", null);
        _defineProperty(_assertThisInitialized(_this), "_secondTouchEnd", null);
        _defineProperty(_assertThisInitialized(_this), "_warningClearTimeout", null);
        _defineProperty(_assertThisInitialized(_this), "_isAnimating", false);
        _defineProperty(_assertThisInitialized(_this), "_animationStart", null);
        _defineProperty(_assertThisInitialized(_this), "_animationEnd", null);
        _defineProperty(_assertThisInitialized(_this), "_zoomStart", null);
        _defineProperty(_assertThisInitialized(_this), "_centerTarget", null);
        _defineProperty(_assertThisInitialized(_this), "_zoomTarget", null);
        _defineProperty(_assertThisInitialized(_this), "_zoomAround", null);
        _defineProperty(_assertThisInitialized(_this), "_animFrame", null);
        _defineProperty(_assertThisInitialized(_this), "_boundsSynced", false);
        _defineProperty(_assertThisInitialized(_this), "_minMaxCache", null);
        _defineProperty(_assertThisInitialized(_this), "_lastZoom", void 0);
        _defineProperty(_assertThisInitialized(_this), "_lastCenter", void 0);
        _defineProperty(_assertThisInitialized(_this), "_centerStart", void 0);
        _defineProperty(_assertThisInitialized(_this), "_resizeObserver", null);
        _defineProperty(_assertThisInitialized(_this), "updateWidthHeight", function() {
            if (_this._containerRef) {
                var rect = _this._containerRef.getBoundingClientRect();
                if (rect && rect.width > 0 && rect.height > 0) {
                    _this.setState({
                        width: rect.width,
                        height: rect.height
                    });
                    return true;
                }
            }
            return false;
        });
        _defineProperty(_assertThisInitialized(_this), "wa", function() {
            var _window;
            return (_window = window).addEventListener.apply(_window, arguments);
        });
        _defineProperty(_assertThisInitialized(_this), "wr", function() {
            var _window2;
            return (_window2 = window).removeEventListener.apply(_window2, arguments);
        });
        _defineProperty(_assertThisInitialized(_this), "bindMouseEvents", function() {
            _this.wa('mousedown', _this.handleMouseDown);
            _this.wa('mouseup', _this.handleMouseUp);
            _this.wa('mousemove', _this.handleMouseMove);
        });
        _defineProperty(_assertThisInitialized(_this), "bindTouchEvents", function() {
            _this.wa('touchstart', _this.handleTouchStart, {
                passive: false
            });
            _this.wa('touchmove', _this.handleTouchMove, {
                passive: false
            });
            _this.wa('touchend', _this.handleTouchEnd, {
                passive: false
            });
        });
        _defineProperty(_assertThisInitialized(_this), "unbindMouseEvents", function() {
            _this.wr('mousedown', _this.handleMouseDown);
            _this.wr('mouseup', _this.handleMouseUp);
            _this.wr('mousemove', _this.handleMouseMove);
        });
        _defineProperty(_assertThisInitialized(_this), "unbindTouchEvents", function() {
            _this.wr('touchstart', _this.handleTouchStart);
            _this.wr('touchmove', _this.handleTouchMove);
            _this.wr('touchend', _this.handleTouchEnd);
        });
        _defineProperty(_assertThisInitialized(_this), "bindResizeEvent", function() {
            _this.wa('resize', _this.updateWidthHeight);
        });
        _defineProperty(_assertThisInitialized(_this), "unbindResizeEvent", function() {
            _this.wr('resize', _this.updateWidthHeight);
        });
        _defineProperty(_assertThisInitialized(_this), "bindWheelEvent", function() {
            if (_this._containerRef) {
                _this._containerRef.addEventListener('wheel', _this.handleWheel, {
                    passive: false
                });
            }
        });
        _defineProperty(_assertThisInitialized(_this), "unbindWheelEvent", function() {
            if (_this._containerRef) {
                _this._containerRef.removeEventListener('wheel', _this.handleWheel);
            }
        });
        _defineProperty(_assertThisInitialized(_this), "setCenterZoomTarget", function(center, zoom, fromProps, zoomAround, animationDuration) {
            if (fromProps === void 0) {
                fromProps = false;
            }
            if (zoomAround === void 0) {
                zoomAround = null;
            }
            if (animationDuration === void 0) {
                animationDuration = ANIMATION_TIME;
            }
            if (_this.props.animate && (!fromProps || _this.distanceInScreens(center, zoom, _this.state.center, _this.state.zoom) <= _this.props.animateMaxScreens)) {
                if (_this._isAnimating) {
                    cancelAnimationFrame(_this._animFrame);
                    var _this$animationStep = _this.animationStep(performanceNow()), centerStep = _this$animationStep.centerStep, zoomStep = _this$animationStep.zoomStep;
                    _this._centerStart = centerStep;
                    _this._zoomStart = zoomStep;
                } else {
                    _this._isAnimating = true;
                    _this._centerStart = _this.limitCenterAtZoom([
                        _this._lastCenter[0],
                        _this._lastCenter[1]
                    ], _this._lastZoom);
                    _this._zoomStart = _this._lastZoom;
                    _this.onAnimationStart();
                }
                _this._animationStart = performanceNow();
                _this._animationEnd = _this._animationStart + animationDuration;
                if (zoomAround) {
                    _this._zoomAround = zoomAround;
                    _this._centerTarget = _this.calculateZoomCenter(_this._lastCenter, zoomAround, _this._lastZoom, zoom);
                } else {
                    _this._zoomAround = null;
                    _this._centerTarget = center;
                }
                _this._zoomTarget = zoom;
                _this._animFrame = requestAnimationFrame(_this.animate);
            } else {
                _this.stopAnimating();
                if (zoomAround) {
                    var _center = _this.calculateZoomCenter(_this._lastCenter, zoomAround, _this._lastZoom, zoom);
                    _this.setCenterZoom(_center, zoom, fromProps);
                } else {
                    _this.setCenterZoom(center || _this.state.center, zoom, fromProps);
                }
            }
        });
        _defineProperty(_assertThisInitialized(_this), "setCenterZoomForChildren", function(center, zoom) {
            _this.setCenterZoomTarget(center || _this.state.center, zoom || _this.state.zoom, true);
        });
        _defineProperty(_assertThisInitialized(_this), "distanceInScreens", function(centerTarget, zoomTarget, center, zoom) {
            var _this$state = _this.state, width = _this$state.width, height = _this$state.height;
            var l1 = _this.latLngToPixel(center, center, zoom);
            var l2 = _this.latLngToPixel(centerTarget, center, zoom);
            var z1 = _this.latLngToPixel(center, center, zoomTarget);
            var z2 = _this.latLngToPixel(centerTarget, center, zoomTarget);
            var w = (Math.abs(l1[0] - l2[0]) + Math.abs(z1[0] - z2[0])) / 2 / width;
            var h = (Math.abs(l1[1] - l2[1]) + Math.abs(z1[1] - z2[1])) / 2 / height;
            return Math.sqrt(w * w + h * h);
        });
        _defineProperty(_assertThisInitialized(_this), "animationStep", function(timestamp) {
            if (!_this._animationEnd || !_this._animationStart || !_this._zoomTarget || !_this._zoomStart || !_this._centerStart || !_this._centerTarget) {
                return {
                    centerStep: _this.state.center,
                    zoomStep: _this.state.zoom
                };
            }
            var length = _this._animationEnd - _this._animationStart;
            var progress = Math.max(timestamp - _this._animationStart, 0);
            var percentage = easeOutQuad(progress / length);
            var zoomDiff = (_this._zoomTarget - _this._zoomStart) * percentage;
            var zoomStep = _this._zoomStart + zoomDiff;
            if (_this._zoomAround) {
                var centerStep = _this.calculateZoomCenter(_this._centerStart, _this._zoomAround, _this._zoomStart, zoomStep);
                return {
                    centerStep: centerStep,
                    zoomStep: zoomStep
                };
            } else {
                var _centerStep = [
                    _this._centerStart[0] + (_this._centerTarget[0] - _this._centerStart[0]) * percentage,
                    _this._centerStart[1] + (_this._centerTarget[1] - _this._centerStart[1]) * percentage
                ];
                return {
                    centerStep: _centerStep,
                    zoomStep: zoomStep
                };
            }
        });
        _defineProperty(_assertThisInitialized(_this), "animate", function(timestamp) {
            if (!_this._animationEnd || timestamp >= _this._animationEnd) {
                _this._isAnimating = false;
                _this.setCenterZoom(_this._centerTarget, _this._zoomTarget, true);
                _this.onAnimationStop();
            } else {
                var _this$animationStep2 = _this.animationStep(timestamp), centerStep = _this$animationStep2.centerStep, zoomStep = _this$animationStep2.zoomStep;
                _this.setCenterZoom(centerStep, zoomStep);
                _this._animFrame = requestAnimationFrame(_this.animate);
            }
        });
        _defineProperty(_assertThisInitialized(_this), "stopAnimating", function() {
            if (_this._isAnimating) {
                _this._isAnimating = false;
                _this.onAnimationStop();
                cancelAnimationFrame(_this._animFrame);
            }
        });
        _defineProperty(_assertThisInitialized(_this), "limitCenterAtZoom", function(center, zoom) {
            var minMax = _this.getBoundsMinMax(zoom || _this.state.zoom);
            return [
                Math.max(Math.min(!center || isNaN(center[0]) ? _this.state.center[0] : center[0], minMax[1]), minMax[0]),
                Math.max(Math.min(!center || isNaN(center[1]) ? _this.state.center[1] : center[1], minMax[3]), minMax[2])
            ];
        });
        _defineProperty(_assertThisInitialized(_this), "onAnimationStart", function() {
            _this.props.onAnimationStart && _this.props.onAnimationStart();
        });
        _defineProperty(_assertThisInitialized(_this), "onAnimationStop", function() {
            _this.props.onAnimationStop && _this.props.onAnimationStop();
        });
        _defineProperty(_assertThisInitialized(_this), "setCenterZoom", function(center, zoom, animationEnded) {
            if (animationEnded === void 0) {
                animationEnded = false;
            }
            var limitedCenter = _this.limitCenterAtZoom(center, zoom);
            if (zoom && Math.round(_this.state.zoom) !== Math.round(zoom)) {
                var tileValues = _this.tileValues(_this.state);
                var nextValues = _this.tileValues({
                    center: limitedCenter,
                    zoom: zoom,
                    width: _this.state.width,
                    height: _this.state.height
                });
                var oldTiles = _this.state.oldTiles;
                _this.setState({
                    oldTiles: oldTiles.filter(function(o) {
                        return o.roundedZoom !== tileValues.roundedZoom;
                    }).concat(tileValues)
                }, NOOP);
                var loadTracker = {};
                for(var x = nextValues.tileMinX; x <= nextValues.tileMaxX; x++){
                    for(var y = nextValues.tileMinY; y <= nextValues.tileMaxY; y++){
                        var key = x + "-" + y + "-" + nextValues.roundedZoom;
                        loadTracker[key] = false;
                    }
                }
                _this._loadTracker = loadTracker;
            }
            _this.setState({
                center: limitedCenter,
                zoom: zoom || _this.state.zoom
            }, NOOP);
            var maybeZoom = _this.props.zoom ? _this.props.zoom : _this._lastZoom;
            var maybeCenter = _this.props.center ? _this.props.center : _this._lastCenter;
            if (zoom && (animationEnded || Math.abs(maybeZoom - zoom) > 0.001 || Math.abs(maybeCenter[0] - limitedCenter[0]) > 0.00001 || Math.abs(maybeCenter[1] - limitedCenter[1]) > 0.00001)) {
                _this._lastZoom = zoom;
                _this._lastCenter = [].concat(limitedCenter);
                _this.syncToProps(limitedCenter, zoom);
            }
        });
        _defineProperty(_assertThisInitialized(_this), "getBoundsMinMax", function(zoom) {
            if (_this.props.limitBounds === 'center') {
                return absoluteMinMax;
            }
            var _this$state2 = _this.state, width = _this$state2.width, height = _this$state2.height;
            if (_this._minMaxCache && _this._minMaxCache[0] === zoom && _this._minMaxCache[1] === width && _this._minMaxCache[2] === height) {
                return _this._minMaxCache[3];
            }
            var pixelsAtZoom = Math.pow(2, zoom) * 256;
            var minLng = width > pixelsAtZoom ? 0 : tile2lng(width / 512, zoom);
            var minLat = height > pixelsAtZoom ? 0 : tile2lat(Math.pow(2, zoom) - height / 512, zoom);
            var maxLng = width > pixelsAtZoom ? 0 : tile2lng(Math.pow(2, zoom) - width / 512, zoom);
            var maxLat = height > pixelsAtZoom ? 0 : tile2lat(height / 512, zoom);
            var minMax = [
                minLat,
                maxLat,
                minLng,
                maxLng
            ];
            _this._minMaxCache = [
                zoom,
                width,
                height,
                minMax
            ];
            return minMax;
        });
        _defineProperty(_assertThisInitialized(_this), "tileLoaded", function(key) {
            if (_this._loadTracker && key in _this._loadTracker) {
                _this._loadTracker[key] = true;
                var unloadedCount = Object.values(_this._loadTracker).filter(function(v) {
                    return !v;
                }).length;
                if (unloadedCount === 0) {
                    _this.setState({
                        oldTiles: []
                    }, NOOP);
                }
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleTouchStart", function(event) {
            if (!_this._containerRef) {
                return;
            }
            if (event.target && parentHasClass(event.target, 'pigeon-drag-block')) {
                return;
            }
            if (event.touches.length === 1) {
                var touch = event.touches[0];
                var pixel = getMousePixel(_this._containerRef, touch);
                if (_this.coordsInside(pixel)) {
                    _this._touchStartPixel = [
                        pixel
                    ];
                    if (!_this.props.twoFingerDrag) {
                        _this.stopAnimating();
                        if (_this._lastTap && performanceNow() - _this._lastTap < DOUBLE_CLICK_DELAY) {
                            event.preventDefault();
                            var latLngNow = _this.pixelToLatLng(_this._touchStartPixel[0]);
                            _this.setCenterZoomTarget(null, Math.max(_this.props.minZoom, Math.min(_this.state.zoom + 1, _this.props.maxZoom)), false, latLngNow);
                        } else {
                            _this._lastTap = performanceNow();
                            _this.trackMoveEvents(pixel);
                        }
                    }
                }
            } else if (event.touches.length === 2 && _this._touchStartPixel) {
                event.preventDefault();
                _this.stopTrackingMoveEvents();
                if (_this.state.pixelDelta || _this.state.zoomDelta) {
                    _this.sendDeltaChange();
                }
                var t1 = getMousePixel(_this._containerRef, event.touches[0]);
                var t2 = getMousePixel(_this._containerRef, event.touches[1]);
                _this._touchStartPixel = [
                    t1,
                    t2
                ];
                _this._touchStartMidPoint = [
                    (t1[0] + t2[0]) / 2,
                    (t1[1] + t2[1]) / 2
                ];
                _this._touchStartDistance = Math.sqrt(Math.pow(t1[0] - t2[0], 2) + Math.pow(t1[1] - t2[1], 2));
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleTouchMove", function(event) {
            if (!_this._containerRef) {
                _this._touchStartPixel = null;
                return;
            }
            if (event.touches.length === 1 && _this._touchStartPixel) {
                var touch = event.touches[0];
                var pixel = getMousePixel(_this._containerRef, touch);
                if (_this.props.twoFingerDrag) {
                    if (_this.coordsInside(pixel)) {
                        _this.showWarning('fingers');
                    }
                } else {
                    event.preventDefault();
                    _this.trackMoveEvents(pixel);
                    _this.setState({
                        pixelDelta: [
                            pixel[0] - _this._touchStartPixel[0][0],
                            pixel[1] - _this._touchStartPixel[0][1]
                        ]
                    }, NOOP);
                }
            } else if (event.touches.length === 2 && _this._touchStartPixel && _this._touchStartMidPoint && _this._touchStartDistance) {
                var _this$state3 = _this.state, width = _this$state3.width, height = _this$state3.height, zoom = _this$state3.zoom;
                event.preventDefault();
                var t1 = getMousePixel(_this._containerRef, event.touches[0]);
                var t2 = getMousePixel(_this._containerRef, event.touches[1]);
                var midPoint = [
                    (t1[0] + t2[0]) / 2,
                    (t1[1] + t2[1]) / 2
                ];
                var midPointDiff = [
                    midPoint[0] - _this._touchStartMidPoint[0],
                    midPoint[1] - _this._touchStartMidPoint[1]
                ];
                var distance = Math.sqrt(Math.pow(t1[0] - t2[0], 2) + Math.pow(t1[1] - t2[1], 2));
                var zoomDelta = Math.max(_this.props.minZoom, Math.min(_this.props.maxZoom, zoom + Math.log2(distance / _this._touchStartDistance))) - zoom;
                var scale = Math.pow(2, zoomDelta);
                var centerDiffDiff = [
                    (width / 2 - midPoint[0]) * (scale - 1),
                    (height / 2 - midPoint[1]) * (scale - 1)
                ];
                _this.setState({
                    zoomDelta: zoomDelta,
                    pixelDelta: [
                        centerDiffDiff[0] + midPointDiff[0] * scale,
                        centerDiffDiff[1] + midPointDiff[1] * scale
                    ]
                }, NOOP);
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleTouchEnd", function(event) {
            if (!_this._containerRef) {
                _this._touchStartPixel = null;
                return;
            }
            if (_this._touchStartPixel) {
                var _this$props = _this.props, zoomSnap = _this$props.zoomSnap, twoFingerDrag = _this$props.twoFingerDrag, minZoom = _this$props.minZoom, maxZoom = _this$props.maxZoom;
                var zoomDelta = _this.state.zoomDelta;
                var _this$sendDeltaChange = _this.sendDeltaChange(), center = _this$sendDeltaChange.center, zoom = _this$sendDeltaChange.zoom;
                if (event.touches.length === 0) {
                    if (twoFingerDrag) {
                        _this.clearWarning();
                    } else {
                        var oldTouchPixel = _this._touchStartPixel[0];
                        var newTouchPixel = getMousePixel(_this._containerRef, event.changedTouches[0]);
                        if (Math.abs(oldTouchPixel[0] - newTouchPixel[0]) > CLICK_TOLERANCE || Math.abs(oldTouchPixel[1] - newTouchPixel[1]) > CLICK_TOLERANCE) {
                            if (!_this._secondTouchEnd || performanceNow() - _this._secondTouchEnd > PINCH_RELEASE_THROW_DELAY) {
                                event.preventDefault();
                                _this.throwAfterMoving(newTouchPixel, center, zoom);
                            }
                        }
                        _this._touchStartPixel = null;
                        _this._secondTouchEnd = null;
                    }
                } else if (event.touches.length === 1) {
                    event.preventDefault();
                    var touch = getMousePixel(_this._containerRef, event.touches[0]);
                    _this._secondTouchEnd = performanceNow();
                    _this._touchStartPixel = [
                        touch
                    ];
                    _this.trackMoveEvents(touch);
                    if (zoomSnap) {
                        var latLng = _this._touchStartMidPoint ? _this.pixelToLatLng(_this._touchStartMidPoint) : _this.state.center;
                        var zoomTarget;
                        if (twoFingerDrag && Math.round(_this.state.zoom) === Math.round(_this.state.zoom + zoomDelta)) {
                            zoomTarget = Math.round(_this.state.zoom);
                        } else {
                            zoomTarget = zoomDelta > 0 ? Math.ceil(_this.state.zoom) : Math.floor(_this.state.zoom);
                        }
                        var _zoom = Math.max(minZoom, Math.min(zoomTarget, maxZoom));
                        _this.setCenterZoomTarget(latLng, _zoom, false, latLng);
                    }
                }
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleMouseDown", function(event) {
            if (!_this._containerRef) {
                return;
            }
            var pixel = getMousePixel(_this._containerRef, event);
            if (event.button === 0 && (!event.target || !parentHasClass(event.target, 'pigeon-drag-block')) && _this.coordsInside(pixel)) {
                _this.stopAnimating();
                event.preventDefault();
                if (_this._lastClick && performanceNow() - _this._lastClick < DOUBLE_CLICK_DELAY) {
                    if (!parentHasClass(event.target, 'pigeon-click-block')) {
                        var latLngNow = _this.pixelToLatLng(_this._mousePosition || pixel);
                        _this.setCenterZoomTarget(null, Math.max(_this.props.minZoom, Math.min(_this.state.zoom + 1, _this.props.maxZoom)), false, latLngNow);
                    }
                } else {
                    _this._lastClick = performanceNow();
                    _this._mouseDown = true;
                    _this._dragStart = pixel;
                    _this.trackMoveEvents(pixel);
                }
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleMouseMove", function(event) {
            if (!_this._containerRef) {
                return;
            }
            _this._mousePosition = getMousePixel(_this._containerRef, event);
            if (_this._mouseDown && _this._dragStart) {
                _this.trackMoveEvents(_this._mousePosition);
                _this.setState({
                    pixelDelta: [
                        _this._mousePosition[0] - _this._dragStart[0],
                        _this._mousePosition[1] - _this._dragStart[1]
                    ]
                }, NOOP);
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleMouseUp", function(event) {
            if (!_this._containerRef) {
                _this._mouseDown = false;
                return;
            }
            var pixelDelta = _this.state.pixelDelta;
            if (_this._mouseDown) {
                _this._mouseDown = false;
                var pixel = getMousePixel(_this._containerRef, event);
                if (_this.props.onClick && (!event.target || !parentHasClass(event.target, 'pigeon-click-block')) && (!pixelDelta || Math.abs(pixelDelta[0]) + Math.abs(pixelDelta[1]) <= CLICK_TOLERANCE)) {
                    var latLng = _this.pixelToLatLng(pixel);
                    _this.props.onClick({
                        event: event,
                        latLng: latLng,
                        pixel: pixel
                    });
                    _this.setState({
                        pixelDelta: undefined
                    }, NOOP);
                } else {
                    var _this$sendDeltaChange2 = _this.sendDeltaChange(), center = _this$sendDeltaChange2.center, zoom = _this$sendDeltaChange2.zoom;
                    _this.throwAfterMoving(pixel, center, zoom);
                }
            }
        });
        _defineProperty(_assertThisInitialized(_this), "stopTrackingMoveEvents", function() {
            _this._moveEvents = [];
        });
        _defineProperty(_assertThisInitialized(_this), "trackMoveEvents", function(coords) {
            var timestamp = performanceNow();
            if (_this._moveEvents.length === 0 || timestamp - _this._moveEvents[_this._moveEvents.length - 1].timestamp > 40) {
                _this._moveEvents.push({
                    timestamp: timestamp,
                    coords: coords
                });
                if (_this._moveEvents.length > 2) {
                    _this._moveEvents.shift();
                }
            }
        });
        _defineProperty(_assertThisInitialized(_this), "throwAfterMoving", function(coords, center, zoom) {
            var _this$state4 = _this.state, width = _this$state4.width, height = _this$state4.height;
            var animate = _this.props.animate;
            var timestamp = performanceNow();
            var lastEvent = _this._moveEvents.shift();
            if (lastEvent && animate) {
                var deltaMs = Math.max(timestamp - lastEvent.timestamp, 1);
                var delta = [
                    (coords[0] - lastEvent.coords[0]) / deltaMs * 120,
                    (coords[1] - lastEvent.coords[1]) / deltaMs * 120
                ];
                var distance = Math.sqrt(delta[0] * delta[0] + delta[1] * delta[1]);
                if (distance > MIN_DRAG_FOR_THROW) {
                    var diagonal = Math.sqrt(width * width + height * height);
                    var throwTime = DIAGONAL_THROW_TIME * distance / diagonal;
                    var lng = tile2lng(lng2tile(center[1], zoom) - delta[0] / 256.0, zoom);
                    var lat = tile2lat(lat2tile(center[0], zoom) - delta[1] / 256.0, zoom);
                    _this.setCenterZoomTarget([
                        lat,
                        lng
                    ], zoom, false, null, throwTime);
                }
            }
            _this.stopTrackingMoveEvents();
        });
        _defineProperty(_assertThisInitialized(_this), "sendDeltaChange", function() {
            var _this$state5 = _this.state, center = _this$state5.center, zoom = _this$state5.zoom, pixelDelta = _this$state5.pixelDelta, zoomDelta = _this$state5.zoomDelta;
            var lat = center[0];
            var lng = center[1];
            if (pixelDelta || zoomDelta !== 0) {
                lng = tile2lng(lng2tile(center[1], zoom + zoomDelta) - (pixelDelta ? pixelDelta[0] / 256.0 : 0), zoom + zoomDelta);
                lat = tile2lat(lat2tile(center[0], zoom + zoomDelta) - (pixelDelta ? pixelDelta[1] / 256.0 : 0), zoom + zoomDelta);
                _this.setCenterZoom([
                    lat,
                    lng
                ], zoom + zoomDelta);
            }
            _this.setState({
                pixelDelta: undefined,
                zoomDelta: 0
            }, NOOP);
            return {
                center: _this.limitCenterAtZoom([
                    lat,
                    lng
                ], zoom + zoomDelta),
                zoom: zoom + zoomDelta
            };
        });
        _defineProperty(_assertThisInitialized(_this), "getBounds", function(center, zoom) {
            if (center === void 0) {
                center = _this.state.center;
            }
            if (zoom === void 0) {
                zoom = _this.zoomPlusDelta();
            }
            var _this$state6 = _this.state, width = _this$state6.width, height = _this$state6.height;
            return {
                ne: _this.pixelToLatLng([
                    width - 1,
                    0
                ], center, zoom),
                sw: _this.pixelToLatLng([
                    0,
                    height - 1
                ], center, zoom)
            };
        });
        _defineProperty(_assertThisInitialized(_this), "syncToProps", function(center, zoom) {
            if (center === void 0) {
                center = _this.state.center;
            }
            if (zoom === void 0) {
                zoom = _this.state.zoom;
            }
            var onBoundsChanged = _this.props.onBoundsChanged;
            if (onBoundsChanged) {
                var bounds = _this.getBounds(center, zoom);
                onBoundsChanged({
                    center: center,
                    zoom: zoom,
                    bounds: bounds,
                    initial: !_this._boundsSynced
                });
                _this._boundsSynced = true;
            }
        });
        _defineProperty(_assertThisInitialized(_this), "handleWheel", function(event) {
            var _this$props2 = _this.props, mouseEvents = _this$props2.mouseEvents, metaWheelZoom = _this$props2.metaWheelZoom, zoomSnap = _this$props2.zoomSnap, animate = _this$props2.animate;
            if (!mouseEvents) {
                return;
            }
            if (!metaWheelZoom || event.metaKey || event.ctrlKey) {
                event.preventDefault();
                var addToZoom = -event.deltaY / SCROLL_PIXELS_FOR_ZOOM_LEVEL;
                if (!zoomSnap && _this._zoomTarget) {
                    var stillToAdd = _this._zoomTarget - _this.state.zoom;
                    _this.zoomAroundMouse(addToZoom + stillToAdd, event);
                } else {
                    if (animate) {
                        _this.zoomAroundMouse(addToZoom, event);
                    } else {
                        if (!_this._lastWheel || performanceNow() - _this._lastWheel > ANIMATION_TIME) {
                            _this._lastWheel = performanceNow();
                            _this.zoomAroundMouse(addToZoom, event);
                        }
                    }
                }
            } else {
                _this.showWarning('wheel');
            }
        });
        _defineProperty(_assertThisInitialized(_this), "showWarning", function(warningType) {
            if (!_this.state.showWarning || _this.state.warningType !== warningType) {
                _this.setState({
                    showWarning: true,
                    warningType: warningType
                });
            }
            if (_this._warningClearTimeout) {
                window.clearTimeout(_this._warningClearTimeout);
            }
            _this._warningClearTimeout = window.setTimeout(_this.clearWarning, WARNING_DISPLAY_TIMEOUT);
        });
        _defineProperty(_assertThisInitialized(_this), "clearWarning", function() {
            if (_this.state.showWarning) {
                _this.setState({
                    showWarning: false
                });
            }
        });
        _defineProperty(_assertThisInitialized(_this), "zoomAroundMouse", function(zoomDiff, event) {
            if (!_this._containerRef) {
                return;
            }
            var zoom = _this.state.zoom;
            var _this$props3 = _this.props, minZoom = _this$props3.minZoom, maxZoom = _this$props3.maxZoom, zoomSnap = _this$props3.zoomSnap;
            _this._mousePosition = getMousePixel(_this._containerRef, event);
            if (!_this._mousePosition || zoom === minZoom && zoomDiff < 0 || zoom === maxZoom && zoomDiff > 0) {
                return;
            }
            var latLngNow = _this.pixelToLatLng(_this._mousePosition);
            var zoomTarget = zoom + zoomDiff;
            if (zoomSnap) {
                zoomTarget = zoomDiff < 0 ? Math.floor(zoomTarget) : Math.ceil(zoomTarget);
            }
            zoomTarget = Math.max(minZoom, Math.min(zoomTarget, maxZoom));
            _this.setCenterZoomTarget(null, zoomTarget, false, latLngNow);
        });
        _defineProperty(_assertThisInitialized(_this), "zoomPlusDelta", function() {
            return _this.state.zoom + _this.state.zoomDelta;
        });
        _defineProperty(_assertThisInitialized(_this), "pixelToLatLng", function(pixel, center, zoom) {
            if (center === void 0) {
                center = _this.state.center;
            }
            if (zoom === void 0) {
                zoom = _this.zoomPlusDelta();
            }
            var _this$state7 = _this.state, width = _this$state7.width, height = _this$state7.height, pixelDelta = _this$state7.pixelDelta;
            var pointDiff = [
                (pixel[0] - width / 2 - (pixelDelta ? pixelDelta[0] : 0)) / 256.0,
                (pixel[1] - height / 2 - (pixelDelta ? pixelDelta[1] : 0)) / 256.0
            ];
            var tileX = lng2tile(center[1], zoom) + pointDiff[0];
            var tileY = lat2tile(center[0], zoom) + pointDiff[1];
            return [
                Math.max(absoluteMinMax[0], Math.min(absoluteMinMax[1], tile2lat(tileY, zoom))),
                Math.max(absoluteMinMax[2], Math.min(absoluteMinMax[3], tile2lng(tileX, zoom)))
            ];
        });
        _defineProperty(_assertThisInitialized(_this), "latLngToPixel", function(latLng, center, zoom) {
            if (center === void 0) {
                center = _this.state.center;
            }
            if (zoom === void 0) {
                zoom = _this.zoomPlusDelta();
            }
            var _this$state8 = _this.state, width = _this$state8.width, height = _this$state8.height, pixelDelta = _this$state8.pixelDelta;
            var tileCenterX = lng2tile(center[1], zoom);
            var tileCenterY = lat2tile(center[0], zoom);
            var tileX = lng2tile(latLng[1], zoom);
            var tileY = lat2tile(latLng[0], zoom);
            return [
                (tileX - tileCenterX) * 256.0 + width / 2 + (pixelDelta ? pixelDelta[0] : 0),
                (tileY - tileCenterY) * 256.0 + height / 2 + (pixelDelta ? pixelDelta[1] : 0)
            ];
        });
        _defineProperty(_assertThisInitialized(_this), "calculateZoomCenter", function(center, coords, oldZoom, newZoom) {
            var _this$state9 = _this.state, width = _this$state9.width, height = _this$state9.height;
            var pixelBefore = _this.latLngToPixel(coords, center, oldZoom);
            var pixelAfter = _this.latLngToPixel(coords, center, newZoom);
            var newCenter = _this.pixelToLatLng([
                width / 2 + pixelAfter[0] - pixelBefore[0],
                height / 2 + pixelAfter[1] - pixelBefore[1]
            ], center, newZoom);
            return _this.limitCenterAtZoom(newCenter, newZoom);
        });
        _defineProperty(_assertThisInitialized(_this), "setRef", function(dom) {
            _this._containerRef = dom;
        });
        _this.syncToProps = debounce(_this.syncToProps, DEBOUNCE_DELAY);
        _this._lastZoom = (_ref2 = (_props$defaultZoom = props.defaultZoom) !== null && _props$defaultZoom !== void 0 ? _props$defaultZoom : props.zoom) !== null && _ref2 !== void 0 ? _ref2 : 14;
        _this._lastCenter = (_ref3 = (_props$defaultCenter = props.defaultCenter) !== null && _props$defaultCenter !== void 0 ? _props$defaultCenter : props.center) !== null && _ref3 !== void 0 ? _ref3 : [
            0,
            0
        ];
        _this.state = {
            zoom: _this._lastZoom,
            center: _this._lastCenter,
            width: (_ref4 = (_props$width = props.width) !== null && _props$width !== void 0 ? _props$width : props.defaultWidth) !== null && _ref4 !== void 0 ? _ref4 : -1,
            height: (_ref5 = (_props$height = props.height) !== null && _props$height !== void 0 ? _props$height : props.defaultHeight) !== null && _ref5 !== void 0 ? _ref5 : -1,
            zoomDelta: 0,
            pixelDelta: undefined,
            oldTiles: [],
            showWarning: false,
            warningType: undefined
        };
        return _this;
    }
    var _proto = Map.prototype;
    _proto.componentDidMount = function componentDidMount() {
        var _this2 = this;
        this.props.mouseEvents && this.bindMouseEvents();
        this.props.touchEvents && this.bindTouchEvents();
        if (!this.props.width || !this.props.height) {
            if (!this.updateWidthHeight()) {
                requestAnimationFrame(this.updateWidthHeight);
            }
            this.bindResizeEvent();
        }
        this.bindWheelEvent();
        this.syncToProps();
        if (typeof window.ResizeObserver !== 'undefined') {
            this._resizeObserver = new window.ResizeObserver(function() {
                _this2.updateWidthHeight();
            });
            this._resizeObserver.observe(this._containerRef);
        }
    };
    _proto.componentWillUnmount = function componentWillUnmount() {
        this.props.mouseEvents && this.unbindMouseEvents();
        this.props.touchEvents && this.unbindTouchEvents();
        this.unbindWheelEvent();
        if (!this.props.width || !this.props.height) {
            this.unbindResizeEvent();
        }
        if (this._resizeObserver) {
            this._resizeObserver.disconnect();
        }
    };
    _proto.componentDidUpdate = function componentDidUpdate(prevProps) {
        var _prevProps$center;
        if (this.props.mouseEvents !== prevProps.mouseEvents) {
            this.props.mouseEvents ? this.bindMouseEvents() : this.unbindMouseEvents();
        }
        if (this.props.touchEvents !== prevProps.touchEvents) {
            this.props.touchEvents ? this.bindTouchEvents() : this.unbindTouchEvents();
        }
        if (this.props.width && this.props.width !== prevProps.width) {
            this.setState({
                width: this.props.width
            });
        }
        if (this.props.height && this.props.height !== prevProps.height) {
            this.setState({
                height: this.props.height
            });
        }
        if (!this.props.center && !this.props.zoom) {
            return;
        }
        if ((!this.props.center || this.props.center[0] === (prevProps === null || prevProps === void 0 ? void 0 : (_prevProps$center = prevProps.center) === null || _prevProps$center === void 0 ? void 0 : _prevProps$center[0]) && this.props.center[1] === prevProps.center[1]) && this.props.zoom === prevProps.zoom) {
            return;
        }
        var currentCenter = this._isAnimating ? this._centerTarget : this.state.center;
        var currentZoom = this._isAnimating ? this._zoomTarget : this.state.zoom;
        if (currentCenter && currentZoom) {
            var _this$props$center, _this$props$zoom;
            var nextCenter = (_this$props$center = this.props.center) !== null && _this$props$center !== void 0 ? _this$props$center : currentCenter;
            var nextZoom = (_this$props$zoom = this.props.zoom) !== null && _this$props$zoom !== void 0 ? _this$props$zoom : currentZoom;
            if (Math.abs(nextZoom - currentZoom) > 0.001 || Math.abs(nextCenter[0] - currentCenter[0]) > 0.0001 || Math.abs(nextCenter[1] - currentCenter[1]) > 0.0001) {
                this.setCenterZoomTarget(nextCenter, nextZoom, true);
            }
        }
    };
    _proto.coordsInside = function coordsInside(pixel) {
        var _this$state10 = this.state, width = _this$state10.width, height = _this$state10.height;
        if (pixel[0] < 0 || pixel[1] < 0 || pixel[0] >= width || pixel[1] >= height) {
            return false;
        }
        var parent = this._containerRef;
        if (parent) {
            var pos = parentPosition(parent);
            var element = document.elementFromPoint(pixel[0] + pos.x, pixel[1] + pos.y);
            return parent === element || parent.contains(element);
        } else {
            return false;
        }
    };
    _proto.tileValues = function tileValues(_ref6) {
        var center = _ref6.center, zoom = _ref6.zoom, pixelDelta = _ref6.pixelDelta, zoomDelta = _ref6.zoomDelta, width = _ref6.width, height = _ref6.height;
        var roundedZoom = Math.round(zoom + (zoomDelta || 0));
        var zoomDiff = zoom + (zoomDelta || 0) - roundedZoom;
        var scale = Math.pow(2, zoomDiff);
        var scaleWidth = width / scale;
        var scaleHeight = height / scale;
        var tileCenterX = lng2tile(center[1], roundedZoom) - (pixelDelta ? pixelDelta[0] / 256.0 / scale : 0);
        var tileCenterY = lat2tile(center[0], roundedZoom) - (pixelDelta ? pixelDelta[1] / 256.0 / scale : 0);
        var halfWidth = scaleWidth / 2 / 256.0;
        var halfHeight = scaleHeight / 2 / 256.0;
        var tileMinX = Math.floor(tileCenterX - halfWidth);
        var tileMaxX = Math.floor(tileCenterX + halfWidth);
        var tileMinY = Math.floor(tileCenterY - halfHeight);
        var tileMaxY = Math.floor(tileCenterY + halfHeight);
        return {
            tileMinX: tileMinX,
            tileMaxX: tileMaxX,
            tileMinY: tileMinY,
            tileMaxY: tileMaxY,
            tileCenterX: tileCenterX,
            tileCenterY: tileCenterY,
            roundedZoom: roundedZoom,
            zoomDelta: zoomDelta || 0,
            scaleWidth: scaleWidth,
            scaleHeight: scaleHeight,
            scale: scale
        };
    };
    _proto.renderTiles = function renderTiles() {
        var _this3 = this;
        var _this$state11 = this.state, oldTiles = _this$state11.oldTiles, width = _this$state11.width, height = _this$state11.height;
        var dprs = this.props.dprs;
        var mapUrl = this.props.provider || osm;
        var _this$tileValues = this.tileValues(this.state), tileMinX = _this$tileValues.tileMinX, tileMaxX = _this$tileValues.tileMaxX, tileMinY = _this$tileValues.tileMinY, tileMaxY = _this$tileValues.tileMaxY, tileCenterX = _this$tileValues.tileCenterX, tileCenterY = _this$tileValues.tileCenterY, roundedZoom = _this$tileValues.roundedZoom, scaleWidth = _this$tileValues.scaleWidth, scaleHeight = _this$tileValues.scaleHeight, scale = _this$tileValues.scale;
        var tiles = [];
        for(var i = 0; i < oldTiles.length; i++){
            var old = oldTiles[i];
            var zoomDiff = old.roundedZoom - roundedZoom;
            if (Math.abs(zoomDiff) > 4 || zoomDiff === 0) {
                continue;
            }
            var pow = 1 / Math.pow(2, zoomDiff);
            var xDiff = -(tileMinX - old.tileMinX * pow) * 256;
            var yDiff = -(tileMinY - old.tileMinY * pow) * 256;
            var _xMin = Math.max(old.tileMinX, 0);
            var _yMin = Math.max(old.tileMinY, 0);
            var _xMax = Math.min(old.tileMaxX, Math.pow(2, old.roundedZoom) - 1);
            var _yMax = Math.min(old.tileMaxY, Math.pow(2, old.roundedZoom) - 1);
            for(var x = _xMin; x <= _xMax; x++){
                for(var y = _yMin; y <= _yMax; y++){
                    tiles.push({
                        key: x + "-" + y + "-" + old.roundedZoom,
                        url: mapUrl(x, y, old.roundedZoom),
                        srcSet: srcSet(dprs, mapUrl, x, y, old.roundedZoom),
                        left: xDiff + (x - old.tileMinX) * 256 * pow,
                        top: yDiff + (y - old.tileMinY) * 256 * pow,
                        width: 256 * pow,
                        height: 256 * pow,
                        active: false
                    });
                }
            }
        }
        var xMin = Math.max(tileMinX, 0);
        var yMin = Math.max(tileMinY, 0);
        var xMax = Math.min(tileMaxX, Math.pow(2, roundedZoom) - 1);
        var yMax = Math.min(tileMaxY, Math.pow(2, roundedZoom) - 1);
        for(var _x = xMin; _x <= xMax; _x++){
            for(var _y = yMin; _y <= yMax; _y++){
                tiles.push({
                    key: _x + "-" + _y + "-" + roundedZoom,
                    url: mapUrl(_x, _y, roundedZoom),
                    srcSet: srcSet(dprs, mapUrl, _x, _y, roundedZoom),
                    left: (_x - tileMinX) * 256,
                    top: (_y - tileMinY) * 256,
                    width: 256,
                    height: 256,
                    active: true
                });
            }
        }
        var boxStyle = {
            width: scaleWidth,
            height: scaleHeight,
            position: 'absolute',
            top: "calc((100% - " + height + "px) / 2)",
            left: "calc((100% - " + width + "px) / 2)",
            overflow: 'hidden',
            willChange: 'transform',
            transform: "scale(" + scale + ", " + scale + ")",
            transformOrigin: 'top left'
        };
        var boxClassname = this.props.boxClassname || 'pigeon-tiles-box';
        var left = -((tileCenterX - tileMinX) * 256 - scaleWidth / 2);
        var top = -((tileCenterY - tileMinY) * 256 - scaleHeight / 2);
        var tilesStyle = {
            position: 'absolute',
            width: (tileMaxX - tileMinX + 1) * 256,
            height: (tileMaxY - tileMinY + 1) * 256,
            willChange: 'transform',
            transform: "translate(" + left + "px, " + top + "px)"
        };
        var Tile = this.props.tileComponent;
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
            style: boxStyle,
            className: boxClassname
        }, /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
            className: "pigeon-tiles",
            style: tilesStyle
        }, tiles.map(function(tile) {
            return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Tile, {
                key: tile.key,
                tile: tile,
                tileLoaded: function tileLoaded() {
                    return _this3.tileLoaded(tile.key);
                }
            });
        })));
    };
    _proto.renderOverlays = function renderOverlays() {
        var _this4 = this;
        var _this$state12 = this.state, width = _this$state12.width, height = _this$state12.height, center = _this$state12.center;
        var mapState = {
            bounds: this.getBounds(),
            zoom: this.zoomPlusDelta(),
            center: center,
            width: width,
            height: height
        };
        var childrenWithProps = __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Children.map(this.props.children, function(child) {
            if (!child) {
                return null;
            }
            if (!/*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isValidElement(child)) {
                return child;
            }
            var _child$props = child.props, anchor = _child$props.anchor, position = _child$props.position, offset = _child$props.offset;
            var c = _this4.latLngToPixel(anchor || position || center);
            return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cloneElement(child, {
                left: c[0] - (offset ? offset[0] : 0),
                top: c[1] - (offset ? offset[1] : 0),
                latLngToPixel: _this4.latLngToPixel,
                pixelToLatLng: _this4.pixelToLatLng,
                setCenterZoom: _this4.setCenterZoomForChildren,
                mapProps: _this4.props,
                mapState: mapState
            });
        });
        var childrenStyle = {
            position: 'absolute',
            width: width,
            height: height,
            top: "calc((100% - " + height + "px) / 2)",
            left: "calc((100% - " + width + "px) / 2)"
        };
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
            className: "pigeon-overlays",
            style: childrenStyle
        }, childrenWithProps);
    };
    _proto.renderAttribution = function renderAttribution() {
        var _this$props4 = this.props, attribution = _this$props4.attribution, attributionPrefix = _this$props4.attributionPrefix;
        if (attribution === false) {
            return null;
        }
        var style = {
            position: 'absolute',
            bottom: 0,
            right: 0,
            fontSize: '11px',
            padding: '2px 5px',
            background: 'rgba(255, 255, 255, 0.7)',
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            color: '#333'
        };
        var linkStyle = {
            color: '#0078A8',
            textDecoration: 'none'
        };
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
            key: "attr",
            className: "pigeon-attribution",
            style: style
        }, attributionPrefix === false ? null : /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("span", null, attributionPrefix || /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("a", {
            href: "https://pigeon-maps.js.org/",
            style: linkStyle,
            target: "_blank",
            rel: "noreferrer noopener"
        }, "Pigeon"), ' | '), attribution || /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("span", null, ' © ', /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("a", {
            href: "https://www.openstreetmap.org/copyright",
            style: linkStyle,
            target: "_blank",
            rel: "noreferrer noopener"
        }, "OpenStreetMap"), ' contributors'));
    };
    _proto.renderWarning = function renderWarning() {
        var _this$props5 = this.props, metaWheelZoom = _this$props5.metaWheelZoom, metaWheelZoomWarning = _this$props5.metaWheelZoomWarning, twoFingerDrag = _this$props5.twoFingerDrag, twoFingerDragWarning = _this$props5.twoFingerDragWarning, warningZIndex = _this$props5.warningZIndex;
        var _this$state13 = this.state, showWarning = _this$state13.showWarning, warningType = _this$state13.warningType, width = _this$state13.width, height = _this$state13.height;
        if (metaWheelZoom && metaWheelZoomWarning || twoFingerDrag && twoFingerDragWarning) {
            var style = {
                position: 'absolute',
                top: 0,
                left: 0,
                width: width,
                height: height,
                overflow: 'hidden',
                pointerEvents: 'none',
                opacity: showWarning ? 100 : 0,
                transition: 'opacity 300ms',
                background: 'rgba(0,0,0,0.5)',
                color: '#fff',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: 22,
                fontFamily: '"Arial", sans-serif',
                textAlign: 'center',
                zIndex: warningZIndex
            };
            var meta = typeof window !== 'undefined' && window.navigator && window.navigator.platform.toUpperCase().indexOf('MAC') >= 0 ? '⌘' : 'ctrl';
            var warningText = warningType === 'fingers' ? twoFingerDragWarning : metaWheelZoomWarning;
            return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
                className: "pigeon-overlay-warning",
                style: style
            }, warningText.replace('META', meta));
        } else {
            return null;
        }
    };
    _proto.render = function render() {
        var _this$props6 = this.props, touchEvents = _this$props6.touchEvents, twoFingerDrag = _this$props6.twoFingerDrag;
        var _this$state14 = this.state, width = _this$state14.width, height = _this$state14.height;
        var containerStyle = {
            width: this.props.width ? width : '100%',
            height: this.props.height ? height : '100%',
            position: 'relative',
            display: 'inline-block',
            overflow: 'hidden',
            background: '#dddddd',
            touchAction: touchEvents ? twoFingerDrag ? 'pan-x pan-y' : 'none' : 'auto'
        };
        var hasSize = !!(width && height);
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
            style: containerStyle,
            ref: this.setRef,
            dir: "ltr"
        }, hasSize && this.renderTiles(), hasSize && this.renderOverlays(), hasSize && this.renderAttribution(), hasSize && this.renderWarning());
    };
    return Map;
}(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Component"]);
_defineProperty(Map, "defaultProps", {
    animate: true,
    metaWheelZoom: false,
    metaWheelZoomWarning: 'Use META + wheel to zoom!',
    twoFingerDrag: false,
    twoFingerDragWarning: 'Use two fingers to move the map',
    zoomSnap: true,
    mouseEvents: true,
    touchEvents: true,
    warningZIndex: 100,
    animateMaxScreens: 5,
    minZoom: 1,
    maxZoom: 18,
    limitBounds: 'center',
    dprs: [],
    tileComponent: ImgTile
});
function Marker(props) {
    var width = typeof props.width !== 'undefined' ? props.width : typeof props.height !== 'undefined' ? props.height * 29 / 34 : 29;
    var height = typeof props.height !== 'undefined' ? props.height : typeof props.width !== 'undefined' ? props.width * 34 / 29 : 34;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(props.hover || false), internalHover = _useState[0], setInternalHover = _useState[1];
    var hover = typeof props.hover === 'undefined' ? internalHover : props.hover;
    var color = props.color || '#93C0D0';
    var eventParameters = function eventParameters(event) {
        return {
            event: event,
            anchor: props.anchor,
            payload: props.payload
        };
    };
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
        style: _objectSpread2({
            position: 'absolute',
            transform: "translate(" + (props.left - width / 2) + "px, " + (props.top - (height - 1)) + "px)",
            filter: hover ? 'drop-shadow(0 0 4px rgba(0, 0, 0, .3))' : '',
            pointerEvents: 'none',
            cursor: 'pointer'
        }, props.style || {}),
        className: props.className ? props.className + " pigeon-click-block" : 'pigeon-click-block',
        onClick: props.onClick ? function(event) {
            return props.onClick(eventParameters(event));
        } : null,
        onContextMenu: props.onContextMenu ? function(event) {
            return props.onContextMenu(eventParameters(event));
        } : null,
        onMouseOver: function onMouseOver(event) {
            props.onMouseOver && props.onMouseOver(eventParameters(event));
            setInternalHover(true);
        },
        onMouseOut: function onMouseOut(event) {
            props.onMouseOut && props.onMouseOut(eventParameters(event));
            setInternalHover(false);
        }
    }, props.children || /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("svg", {
        width: width,
        height: height,
        viewBox: "0 0 61 71",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg"
    }, /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("g", {
        style: {
            pointerEvents: 'auto'
        }
    }, /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("path", {
        d: "M52 31.5C52 36.8395 49.18 42.314 45.0107 47.6094C40.8672 52.872 35.619 57.678 31.1763 61.6922C30.7916 62.0398 30.2084 62.0398 29.8237 61.6922C25.381 57.678 20.1328 52.872 15.9893 47.6094C11.82 42.314 9 36.8395 9 31.5C9 18.5709 18.6801 9 30.5 9C42.3199 9 52 18.5709 52 31.5Z",
        fill: color,
        stroke: "white",
        strokeWidth: "4"
    }), /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("circle", {
        cx: "30.5",
        cy: "30.5",
        r: "8.5",
        fill: "white",
        opacity: hover ? 0.98 : 0.6
    }))));
}
function Overlay(props) {
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
        style: _objectSpread2({
            position: 'absolute',
            transform: "translate(" + props.left + "px, " + props.top + "px)"
        }, props.style || {}),
        className: props.className ? props.className + " pigeon-click-block" : 'pigeon-click-block'
    }, props.children);
}
var defaultSvgAttributes = {
    fill: '#93c0d099',
    strokeWidth: '2',
    stroke: 'white',
    r: '30'
};
function PointComponent(props) {
    var _props$svgAttributes;
    var latLngToPixel = props.latLngToPixel;
    var _props$coordinates = props.coordinates, y = _props$coordinates[0], x = _props$coordinates[1];
    var _latLngToPixel = latLngToPixel([
        x,
        y
    ]), cx = _latLngToPixel[0], cy = _latLngToPixel[1];
    if ((_props$svgAttributes = props.svgAttributes) !== null && _props$svgAttributes !== void 0 && _props$svgAttributes.path) {
        var path = "M" + cx + "," + cy + "c" + props.svgAttributes.path.split(/[c|C|L|l|v|V|h|H]([\s\S]*)/)[1];
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("path", _objectSpread2({
            d: path
        }, props.svgAttributes));
    }
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("circle", _objectSpread2({
        cx: cx,
        cy: cy
    }, props.svgAttributes));
}
function MultiPoint(props) {
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, null, props.coordinates.map(function(point, i) {
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(PointComponent, _objectSpread2(_objectSpread2({}, props), {}, {
            coordinates: point,
            key: i
        }));
    }));
}
function LineString(props) {
    var latLngToPixel = props.latLngToPixel;
    var p = 'M' + props.coordinates.reduce(function(a, _ref) {
        var y = _ref[0], x = _ref[1];
        var _latLngToPixel2 = latLngToPixel([
            x,
            y
        ]), v = _latLngToPixel2[0], w = _latLngToPixel2[1];
        return a + ' ' + v + ' ' + w;
    }, '');
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("path", _objectSpread2({
        d: p
    }, props.svgAttributes));
}
function MultiLineString(props) {
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, null, props.coordinates.map(function(line, i) {
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(LineString, _objectSpread2(_objectSpread2({}, props), {}, {
            coordinates: line,
            key: i
        }));
    }));
}
function Polygon(props) {
    var latLngToPixel = props.latLngToPixel;
    var p = props.coordinates.reduce(function(a, part) {
        return a + ' M' + part.reduce(function(a, _ref2) {
            var y = _ref2[0], x = _ref2[1];
            var _latLngToPixel3 = latLngToPixel([
                x,
                y
            ]), v = _latLngToPixel3[0], w = _latLngToPixel3[1];
            return a + ' ' + v + ' ' + w;
        }, '') + 'Z';
    }, '');
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("path", _objectSpread2({
        d: p
    }, props.svgAttributes));
}
function MultiPolygon(props) {
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, null, props.coordinates.map(function(polygon, i) {
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Polygon, _objectSpread2(_objectSpread2({}, props), {}, {
            coordinates: polygon,
            key: i
        }));
    }));
}
function GeometryCollection(props) {
    var renderer = {
        Point: PointComponent,
        MultiPoint: MultiPoint,
        LineString: LineString,
        MultiLineString: MultiLineString,
        Polygon: Polygon,
        MultiPolygon: MultiPolygon
    };
    var _props$geometry = props.geometry, type = _props$geometry.type, coordinates = _props$geometry.coordinates, geometries = _props$geometry.geometries;
    if (type === 'GeometryCollection') {
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, null, geometries.map(function(geometry, i) {
            return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(GeometryCollection, _objectSpread2(_objectSpread2({
                key: i
            }, props), {}, {
                geometry: geometry
            }));
        }));
    }
    var Component = renderer[type];
    if (Component === undefined) {
        console.warn("The GeoJson Type " + type + " is not known");
        return null;
    }
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Component, {
        latLngToPixel: props.latLngToPixel,
        geometry: props.geometry,
        coordinates: coordinates,
        svgAttributes: props.svgAttributes
    });
}
function GeoJsonFeature(props) {
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(props.hover || false), internalHover = _useState[0], setInternalHover = _useState[1];
    var hover = props.hover !== undefined ? props.hover : internalHover;
    var callbackSvgAttributes = props.styleCallback && props.styleCallback(props.feature, hover);
    var svgAttributes = callbackSvgAttributes ? props.svgAttributes ? _objectSpread2(_objectSpread2({}, props.svgAttributes), callbackSvgAttributes) : callbackSvgAttributes : props.svgAttributes ? props.svgAttributes : defaultSvgAttributes;
    var eventParameters = function eventParameters(event) {
        return {
            event: event,
            anchor: props.anchor,
            payload: props.feature
        };
    };
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("g", {
        clipRule: "evenodd",
        style: {
            pointerEvents: 'auto'
        },
        onClick: props.onClick ? function(event) {
            return props.onClick(eventParameters(event));
        } : null,
        onContextMenu: props.onContextMenu ? function(event) {
            return props.onContextMenu(eventParameters(event));
        } : null,
        onMouseOver: function onMouseOver(event) {
            props.onMouseOver && props.onMouseOver(eventParameters(event));
            setInternalHover(true);
        },
        onMouseOut: function onMouseOut(event) {
            props.onMouseOut && props.onMouseOut(eventParameters(event));
            setInternalHover(false);
        }
    }, /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(GeometryCollection, _objectSpread2(_objectSpread2(_objectSpread2({}, props), props.feature), {}, {
        svgAttributes: svgAttributes
    })));
}
function GeoJson(props) {
    var _props$mapState = props.mapState, width = _props$mapState.width, height = _props$mapState.height;
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
        style: _objectSpread2({
            position: 'absolute',
            left: '0',
            top: '0',
            pointerEvents: 'none',
            cursor: 'pointer'
        }, props.style || {}),
        className: props.className ? props.className + " pigeon-click-block" : 'pigeon-click-block'
    }, /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("svg", {
        width: width,
        height: height,
        viewBox: "0 0 " + width + " " + height,
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg"
    }, props.data && props.data.features.map(function(feature, i) {
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(GeoJsonFeature, _objectSpread2(_objectSpread2({
            key: i
        }, props), {}, {
            feature: feature
        }));
    }), __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Children.map(props.children, function(child) {
        if (!child) {
            return null;
        }
        if (!/*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isValidElement(child)) {
            return child;
        }
        return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cloneElement(child, props);
    })));
}
function GeoJsonLoader(props) {
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(props.data ? props.data : null), data = _useState2[0], setData = _useState2[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GeoJsonLoader.useEffect": function() {
            fetch(props.link).then({
                "GeoJsonLoader.useEffect": function(response) {
                    return response.json();
                }
            }["GeoJsonLoader.useEffect"]).then({
                "GeoJsonLoader.useEffect": function(data) {
                    return setData(data);
                }
            }["GeoJsonLoader.useEffect"]);
        }
    }["GeoJsonLoader.useEffect"], [
        props.link
    ]);
    return data ? /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(GeoJson, _objectSpread2({
        data: data
    }, props)) : null;
}
function isDescendentOf(element, ancestor) {
    while(element){
        if (element === ancestor) {
            return true;
        }
        element = element.parentElement;
    }
    return false;
}
var defaultState = {
    isDragging: false,
    startX: undefined,
    startY: undefined,
    startLeft: undefined,
    startTop: undefined,
    deltaX: 0,
    deltaY: 0
};
function Draggable(props) {
    var dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    var propsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(props);
    var stateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(_objectSpread2({}, defaultState));
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultState), _state = _useState[0], _setState = _useState[1];
    propsRef.current = props;
    var setState = function setState(stateUpdate) {
        var newState = _objectSpread2(_objectSpread2({}, stateRef.current), stateUpdate);
        stateRef.current = newState;
        _setState(newState);
    };
    var _props$mapProps = props.mapProps, mouseEvents = _props$mapProps.mouseEvents, touchEvents = _props$mapProps.touchEvents;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Draggable.useEffect": function() {
            var handleDragStart = function handleDragStart(event) {
                if (isDescendentOf(event.target, dragRef.current)) {
                    event.preventDefault();
                    setState({
                        isDragging: true,
                        startX: ('touches' in event ? event.touches[0] : event).clientX,
                        startY: ('touches' in event ? event.touches[0] : event).clientY,
                        startLeft: propsRef.current.left,
                        startTop: propsRef.current.top,
                        deltaX: 0,
                        deltaY: 0
                    });
                    if (propsRef.current.onDragStart) {
                        var _propsRef$current = propsRef.current, _left = _propsRef$current.left, _top = _propsRef$current.top, offset = _propsRef$current.offset, pixelToLatLng = _propsRef$current.pixelToLatLng;
                        propsRef.current.onDragMove(pixelToLatLng([
                            _left + (offset ? offset[0] : 0),
                            _top + (offset ? offset[1] : 0)
                        ]));
                    }
                }
            };
            var handleDragMove = function handleDragMove(event) {
                if (!stateRef.current.isDragging) {
                    return;
                }
                event.preventDefault();
                var x = ('touches' in event ? event.touches[0] : event).clientX;
                var y = ('touches' in event ? event.touches[0] : event).clientY;
                var deltaX = x - stateRef.current.startX;
                var deltaY = y - stateRef.current.startY;
                setState({
                    deltaX: deltaX,
                    deltaY: deltaY
                });
                if (propsRef.current.onDragMove) {
                    var _propsRef$current2 = propsRef.current, offset = _propsRef$current2.offset, pixelToLatLng = _propsRef$current2.pixelToLatLng;
                    var _stateRef$current = stateRef.current, _startLeft = _stateRef$current.startLeft, _startTop = _stateRef$current.startTop;
                    propsRef.current.onDragMove(pixelToLatLng([
                        _startLeft + deltaX + (offset ? offset[0] : 0),
                        _startTop + deltaY + (offset ? offset[1] : 0)
                    ]));
                }
            };
            var handleDragEnd = function handleDragEnd(event) {
                var _propsRef$current$onD, _propsRef$current4;
                if (!stateRef.current.isDragging) {
                    return;
                }
                event.preventDefault();
                var _propsRef$current3 = propsRef.current, offset = _propsRef$current3.offset, pixelToLatLng = _propsRef$current3.pixelToLatLng;
                var _stateRef$current2 = stateRef.current, deltaX = _stateRef$current2.deltaX, deltaY = _stateRef$current2.deltaY, startLeft = _stateRef$current2.startLeft, startTop = _stateRef$current2.startTop;
                (_propsRef$current$onD = (_propsRef$current4 = propsRef.current).onDragEnd) === null || _propsRef$current$onD === void 0 ? void 0 : _propsRef$current$onD.call(_propsRef$current4, pixelToLatLng([
                    startLeft + deltaX + (offset ? offset[0] : 0),
                    startTop + deltaY + (offset ? offset[1] : 0)
                ]));
                setState({
                    isDragging: false,
                    startX: undefined,
                    startY: undefined,
                    startLeft: undefined,
                    startTop: undefined,
                    deltaX: 0,
                    deltaY: 0
                });
            };
            var wa = function wa(e, t, o) {
                return window.addEventListener(e, t, o);
            };
            var wr = function wr(e, t) {
                return window.removeEventListener(e, t);
            };
            if (mouseEvents) {
                wa('mousedown', handleDragStart);
                wa('mousemove', handleDragMove);
                wa('mouseup', handleDragEnd);
            }
            if (touchEvents) {
                wa('touchstart', handleDragStart, {
                    passive: false
                });
                wa('touchmove', handleDragMove, {
                    passive: false
                });
                wa('touchend', handleDragEnd, {
                    passive: false
                });
            }
            return ({
                "Draggable.useEffect": function() {
                    if (mouseEvents) {
                        wr('mousedown', handleDragStart);
                        wr('mousemove', handleDragMove);
                        wr('mouseup', handleDragEnd);
                    }
                    if (touchEvents) {
                        wr('touchstart', handleDragStart);
                        wr('touchmove', handleDragMove);
                        wr('touchend', handleDragEnd);
                    }
                }
            })["Draggable.useEffect"];
        }
    }["Draggable.useEffect"], [
        mouseEvents,
        touchEvents
    ]);
    var left = props.left, top = props.top, className = props.className, style = props.style;
    var deltaX = _state.deltaX, deltaY = _state.deltaY, startLeft = _state.startLeft, startTop = _state.startTop, isDragging = _state.isDragging;
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
        style: _objectSpread2(_objectSpread2({
            cursor: isDragging ? 'grabbing' : 'grab'
        }, style || {}), {}, {
            position: 'absolute',
            transform: "translate(" + (isDragging ? startLeft + deltaX : left) + "px, " + (isDragging ? startTop + deltaY : top) + "px)"
        }),
        ref: dragRef,
        className: "pigeon-drag-block" + (className ? " " + className : '')
    }, props.children);
}
var commonStyle = {
    position: 'absolute',
    top: 10,
    left: 10
};
var commonButtonStyle = {
    width: 28,
    height: 28,
    borderRadius: 2,
    boxShadow: '0 1px 4px -1px rgba(0,0,0,.3)',
    background: 'white',
    lineHeight: '26px',
    fontSize: '20px',
    fontWeight: 700,
    color: '#666',
    marginBottom: 1,
    cursor: 'pointer',
    border: 'none',
    display: 'block',
    outline: 'none'
};
function ZoomControl(_ref) {
    var style = _ref.style, buttonStyle = _ref.buttonStyle, setCenterZoom = _ref.setCenterZoom, mapState = _ref.mapState, mapProps = _ref.mapProps;
    return /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("div", {
        className: "pigeon-zoom-buttons pigeon-drag-block",
        style: style ? _objectSpread2(_objectSpread2({}, commonStyle), style) : commonStyle
    }, /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("button", {
        className: "pigeon-zoom-in",
        type: "button",
        style: buttonStyle ? _objectSpread2(_objectSpread2({}, commonButtonStyle), buttonStyle) : commonButtonStyle,
        onClick: function onClick() {
            return setCenterZoom(mapState.center, Math.min(mapState.zoom + 1, mapProps.maxZoom));
        }
    }, "+"), /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("button", {
        className: "pigeon-zoom-out",
        type: "button",
        style: buttonStyle ? _objectSpread2(_objectSpread2({}, commonButtonStyle), buttonStyle) : commonButtonStyle,
        onClick: function onClick() {
            return setCenterZoom(mapState.center, Math.max(mapState.zoom - 1, mapProps.minZoom));
        }
    }, "\u2013"));
}
;
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>X
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
];
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("x", __iconNode);
;
 //# sourceMappingURL=x.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>MapPin
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
            key: "1r0f0z"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "10",
            r: "3",
            key: "ilqhr7"
        }
    ]
];
const MapPin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("map-pin", __iconNode);
;
 //# sourceMappingURL=map-pin.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MapPin",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Zap
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db"
        }
    ]
];
const Zap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("zap", __iconNode);
;
 //# sourceMappingURL=zap.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Zap",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Clock
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M12 6v6l4 2",
            key: "mmk7yg"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ]
];
const Clock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("clock", __iconNode);
;
 //# sourceMappingURL=clock.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Clock",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>CircleAlert
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12",
            y1: "8",
            y2: "12",
            key: "1pkeuh"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12.01",
            y1: "16",
            y2: "16",
            key: "4dfq90"
        }
    ]
];
const CircleAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("circle-alert", __iconNode);
;
 //# sourceMappingURL=circle-alert.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertCircle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript)");
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>CircleCheckBig
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M21.801 10A10 10 0 1 1 17 3.335",
            key: "yps3ct"
        }
    ],
    [
        "path",
        {
            d: "m9 11 3 3L22 4",
            key: "1pflzl"
        }
    ]
];
const CircleCheckBig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("circle-check-big", __iconNode);
;
 //# sourceMappingURL=circle-check-big.js.map
}),
"[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CheckCircle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$front$2d$end$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/front-end/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=front-end_13161704._.js.map