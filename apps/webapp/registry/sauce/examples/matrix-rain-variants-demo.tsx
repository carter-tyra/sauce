import { HudMatrixRain } from "@/registry/sauce/ui/hud-matrix-rain"

export default function MatrixRainVariantsDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Binary (01)
        </h4>
        <HudMatrixRain density={20} speed={50} chars="01" height={200} />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Hex Characters
        </h4>
        <HudMatrixRain
          density={20}
          speed={50}
          chars="0123456789ABCDEF"
          height={200}
        />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Japanese Katakana
        </h4>
        <HudMatrixRain
          density={15}
          speed={50}
          chars="ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜｦﾝ"
          height={200}
        />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Dense + Fast
        </h4>
        <HudMatrixRain density={10} speed={30} chars="01" height={200} />
      </div>
    </div>
  )
}
