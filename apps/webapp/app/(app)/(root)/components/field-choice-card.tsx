import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSet,
    FieldTitle,
    } from "@/registry/sauce/ui/hud-field"
    import {
    HudRadioGroup,
    HudRadioGroupItem,
  } from "@/registry/sauce/ui/hud-radio-group"
  
  export function FieldChoiceCard() {
    return (
      <div className="w-full max-w-md">
        <FieldGroup>
          <FieldSet>
            <FieldLabel htmlFor="compute-environment-p8w" className="text-primary/90 font-mono tracking-[-0.03em] text-xs">
              Compute Environment
            </FieldLabel>
            <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
              Select the compute environment for your cluster.
            </FieldDescription>
            <HudRadioGroup defaultValue="kubernetes">
              <FieldLabel htmlFor="kubernetes-r2h" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                <Field orientation="horizontal">
                  <HudRadioGroupItem
                    value="kubernetes"
                    id="kubernetes-r2h"
                    aria-label="Kubernetes"
                    className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                  />
                  <FieldContent>
                    <FieldTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Kubernetes</FieldTitle>
                    <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                      Run GPU workloads on a K8s configured cluster.
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="vm-z4k" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                <Field orientation="horizontal">
                  <HudRadioGroupItem
                    value="vm"
                    id="vm-z4k"
                    aria-label="Virtual Machine"
                    className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                  />
                  <FieldContent>
                    <FieldTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Virtual Machine</FieldTitle>
                    <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                      Access a VM configured cluster to run workloads.
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </HudRadioGroup>
          </FieldSet>
        </FieldGroup>
      </div>
    )
  }